import { Hall, Review, School, schools as demoSchools, getSchoolById as getDemoSchoolById, getHallById as getDemoHallById } from '@/lib/data';
import { getSupabaseAdmin, hasSupabaseEnv } from '@/lib/supabase';

type DbSchool = {
  id: string;
  name: string;
  city: string;
  hero_label: string | null;
  is_featured: boolean | null;
};

type DbHall = {
  id: string;
  school_id: string;
  name: string;
  category: 'On-campus' | 'Near campus';
  rating: number | null;
  review_count: number | null;
  price_band: '$$' | '$$$' | null;
  room_types: string[] | null;
  best_for: string | null;
  summary: string | null;
  image_label: string | null;
  distance: Record<string, number> | null;
  infrastructure: { label: string }[] | null;
  fits: { item: string; score: number }[] | null;
  floor_plans: { floor: string; plans2D: string[]; plans3D: string[] }[] | null;
  review_breakdown: { location: number; quietness: number; social: number; storage: number; cleanliness: number } | null;
};

type DbReview = {
  id: string;
  hall_id: string;
  title: string;
  meta: string;
  score: number;
  text: string;
  created_at: string;
};

function mapHall(dbHall: DbHall, reviews: Review[] = []): Hall {
  return {
    id: dbHall.id,
    name: dbHall.name,
    category: dbHall.category,
    rating: dbHall.rating ?? 0,
    reviewCount: dbHall.review_count ?? reviews.length,
    priceBand: dbHall.price_band ?? '$$',
    roomTypes: dbHall.room_types ?? [],
    bestFor: dbHall.best_for ?? 'Unknown',
    summary: dbHall.summary ?? '',
    imageLabel: dbHall.image_label ?? 'Residence hall image',
    distance: dbHall.distance ?? {},
    infrastructure: dbHall.infrastructure ?? [],
    fits: dbHall.fits ?? [],
    floorPlans: dbHall.floor_plans ?? [],
    reviewBreakdown: dbHall.review_breakdown ?? { location: 0, quietness: 0, social: 0, storage: 0, cleanliness: 0 },
    reviews,
  };
}

function mapSchoolsFromDatabase(dbSchools: DbSchool[], dbHalls: DbHall[] = []): School[] {
  const hallsBySchool = new Map<string, Hall[]>();

  dbHalls.forEach((hall) => {
    const current = hallsBySchool.get(hall.school_id) ?? [];
    current.push(mapHall(hall));
    hallsBySchool.set(hall.school_id, current);
  });

  return dbSchools.map((school) => ({
    id: school.id,
    name: school.name,
    city: school.city,
    heroLabel: school.hero_label ?? 'School image / map',
    halls: hallsBySchool.get(school.id) ?? [],
  }));
}

export async function getSchools(): Promise<School[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return demoSchools;

  const { data: dbSchools, error: schoolError } = await supabase.from('schools').select('*').order('name');
  if (schoolError || !dbSchools?.length) return demoSchools;

  const { data: dbHalls, error: hallError } = await supabase.from('halls').select('*').order('name');
  if (hallError) {
    return mapSchoolsFromDatabase(dbSchools as DbSchool[]);
  }

  return mapSchoolsFromDatabase(dbSchools as DbSchool[], (dbHalls as DbHall[] | null) ?? []);
}

export async function getFeaturedSchools(): Promise<School[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return demoSchools.slice(0, 3);

  const { data: dbSchools, error: schoolError } = await supabase
    .from('schools')
    .select('*')
    .eq('is_featured', true)
    .order('name');

  if (schoolError || !dbSchools?.length) {
    const allSchools = await getSchools();
    return allSchools.slice(0, 3);
  }

  const featuredIds = (dbSchools as DbSchool[]).map((school) => school.id);
  const { data: dbHalls, error: hallError } = await supabase
    .from('halls')
    .select('*')
    .in('school_id', featuredIds)
    .order('name');

  if (hallError) {
    return mapSchoolsFromDatabase(dbSchools as DbSchool[]);
  }

  return mapSchoolsFromDatabase(dbSchools as DbSchool[], (dbHalls as DbHall[] | null) ?? []);
}

export async function getSchoolById(id: string): Promise<School | undefined> {
  const allSchools = await getSchools();
  return allSchools.find((school) => school.id === id) ?? getDemoSchoolById(id);
}

export async function getHallById(schoolId: string, hallId: string): Promise<Hall | undefined> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return getDemoHallById(schoolId, hallId);

  const { data: hall } = await supabase.from('halls').select('*').eq('id', hallId).eq('school_id', schoolId).maybeSingle();
  if (!hall) return getDemoHallById(schoolId, hallId);

  const { data: reviews } = await supabase.from('reviews').select('*').eq('hall_id', hallId).order('created_at', { ascending: false });
  const mappedReviews: Review[] = ((reviews as DbReview[] | null) ?? []).map((review) => ({
    id: review.id,
    title: review.title,
    meta: review.meta,
    score: review.score,
    text: review.text,
    created_at: review.created_at,
  }));

  return mapHall(hall as DbHall, mappedReviews.length ? mappedReviews : getDemoHallById(schoolId, hallId)?.reviews ?? []);
}

export function isDatabaseReady() {
  return hasSupabaseEnv();
}
