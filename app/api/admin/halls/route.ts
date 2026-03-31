import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

function parseJsonField(value: FormDataEntryValue | null, fieldName: string) {
  try {
    return JSON.parse(String(value ?? ''));
  } catch {
    throw new Error(`The ${fieldName} field is not valid JSON.`);
  }
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const adminSecret = String(formData.get('adminSecret') ?? '');

  if (!process.env.ADMIN_SECRET || adminSecret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: 'Wrong admin secret.' }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase is not connected yet.' }, { status: 500 });
  }

  let payload;
  try {
    payload = {
      school_id: String(formData.get('schoolId') ?? '').trim(),
      id: String(formData.get('id') ?? '').trim(),
      name: String(formData.get('name') ?? '').trim(),
      category: String(formData.get('category') ?? 'On-campus').trim(),
      rating: 0,
      review_count: 0,
      price_band: String(formData.get('priceBand') ?? '$$').trim(),
      room_types: String(formData.get('roomTypes') ?? '').split(',').map((item) => item.trim()).filter(Boolean),
      best_for: String(formData.get('bestFor') ?? '').trim(),
      summary: String(formData.get('summary') ?? '').trim(),
      image_label: String(formData.get('imageLabel') ?? '').trim(),
      distance: parseJsonField(formData.get('distance'), 'distance'),
      infrastructure: parseJsonField(formData.get('infrastructure'), 'infrastructure'),
      fits: parseJsonField(formData.get('fits'), 'fits'),
      floor_plans: parseJsonField(formData.get('floorPlans'), 'floor plans'),
      review_breakdown: parseJsonField(formData.get('reviewBreakdown'), 'review breakdown'),
    };
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Bad JSON.' }, { status: 400 });
  }

  const { error } = await supabase.from('halls').upsert(payload);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.redirect(new URL('/admin', request.url), 303);
}
