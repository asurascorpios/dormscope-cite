export type InfrastructureItem = {
  label: string;
};

export type FitItem = {
  item: string;
  score: number;
};

export type FloorPlan = {
  floor: string;
  plans2D: string[];
  plans3D: string[];
};

export type Review = {
  id?: string;
  title: string;
  meta: string;
  score: number;
  text: string;
  created_at?: string;
};

export type ReviewBreakdown = {
  location: number;
  quietness: number;
  social: number;
  storage: number;
  cleanliness: number;
};

export type Hall = {
  id: string;
  name: string;
  category: 'On-campus' | 'Near campus';
  rating: number;
  reviewCount: number;
  priceBand: '$$' | '$$$';
  roomTypes: string[];
  bestFor: string;
  summary: string;
  imageLabel: string;
  distance: Record<string, number>;
  infrastructure: InfrastructureItem[];
  fits: FitItem[];
  floorPlans: FloorPlan[];
  reviewBreakdown: ReviewBreakdown;
  reviews: Review[];
};

export type School = {
  id: string;
  name: string;
  city: string;
  heroLabel: string;
  halls: Hall[];
};

export const schools: School[] = [
  {
    id: 'uchicago',
    name: 'University of Chicago',
    city: 'Chicago, IL',
    heroLabel: 'University of Chicago campus map preview',
    halls: [
      {
        id: 'woodlawn',
        name: 'Woodlawn Residential Commons',
        category: 'On-campus',
        rating: 4.6,
        reviewCount: 204,
        priceBand: '$$$',
        roomTypes: ['Single', 'Double'],
        bestFor: 'Quiet / comfort',
        summary: 'Modern, cleaner, quieter, and generally more premium-feeling.',
        imageLabel: 'Woodlawn exterior image',
        distance: { 'Main Quad': 9, Engineering: 12, Library: 8, Dining: 3, Gym: 10 },
        infrastructure: [{ label: 'Laundry' }, { label: 'A/C' }, { label: 'Dining nearby' }, { label: 'Accessible' }, { label: 'Study spaces' }],
        fits: [
          { item: 'Mini fridge', score: 96 },
          { item: 'Microwave', score: 88 },
          { item: 'Monitor setup', score: 90 },
          { item: 'Mirror', score: 92 },
          { item: 'Gaming chair', score: 74 }
        ],
        floorPlans: [
          { floor: 'Floor 1', plans2D: ['Double layout', 'Single layout'], plans3D: ['Double walkthrough'] },
          { floor: 'Floor 2', plans2D: ['Double layout', 'Single layout'], plans3D: ['Single walkthrough'] },
          { floor: 'Floor 3', plans2D: ['Double layout'], plans3D: ['Corner room mockup'] }
        ],
        reviewBreakdown: { location: 4.8, quietness: 4.2, social: 3.9, storage: 4.1, cleanliness: 4.4 },
        reviews: [
          { title: 'Quiet and modern', meta: 'Double room · 2025–26', score: 5, text: 'Very solid if you care about comfort and not living in chaos. Slightly less social than some older halls.' },
          { title: 'Good quality of life', meta: 'Single room · 2024–25', score: 4, text: 'Modern building, pretty clean, and room layout felt efficient. Distance is fine, not amazing.' }
        ]
      },
      {
        id: 'maxp',
        name: 'Max Palevsky Residential Commons',
        category: 'On-campus',
        rating: 4.1,
        reviewCount: 173,
        priceBand: '$$',
        roomTypes: ['Double', 'Suite'],
        bestFor: 'Social life',
        summary: 'Very social and lively. Great if you want activity, not ideal if you want silence.',
        imageLabel: 'Max Palevsky exterior image',
        distance: { 'Main Quad': 6, Engineering: 11, Library: 7, Dining: 4, Gym: 8 },
        infrastructure: [{ label: 'Laundry' }, { label: 'A/C' }, { label: 'Dining nearby' }, { label: 'Gym nearby' }, { label: 'Green space' }],
        fits: [
          { item: 'Mini fridge', score: 87 },
          { item: 'Microwave', score: 73 },
          { item: 'Monitor setup', score: 75 },
          { item: 'Mirror', score: 81 },
          { item: 'Gaming chair', score: 48 }
        ],
        floorPlans: [
          { floor: 'Floor 2', plans2D: ['Double layout', 'Suite layout'], plans3D: ['Double walkthrough'] },
          { floor: 'Floor 4', plans2D: ['Suite layout'], plans3D: ['Suite common area'] }
        ],
        reviewBreakdown: { location: 4.7, quietness: 3.0, social: 4.8, storage: 3.4, cleanliness: 3.8 },
        reviews: [
          { title: 'Great socially, loud at night', meta: 'Double room · 2025–26', score: 4, text: 'Fantastic if you want energy and people. Not ideal if you want a quiet life.' }
        ]
      },
      {
        id: 'ivy',
        name: 'Ivy Residences',
        category: 'Near campus',
        rating: 4.0,
        reviewCount: 68,
        priceBand: '$$$',
        roomTypes: ['Studio', '2 Bed'],
        bestFor: 'Space',
        summary: 'Feels more adult and less cramped, but you lose the dorm social scene.',
        imageLabel: 'Ivy Residences exterior image',
        distance: { 'Main Quad': 15, Engineering: 18, Library: 14, Dining: 11, Gym: 9 },
        infrastructure: [{ label: 'Laundry' }, { label: 'A/C' }, { label: 'Gym nearby' }, { label: 'Transit nearby' }],
        fits: [
          { item: 'Mini fridge', score: 99 },
          { item: 'Microwave', score: 99 },
          { item: 'Monitor setup', score: 94 },
          { item: 'Mirror', score: 96 },
          { item: 'Gaming chair', score: 89 }
        ],
        floorPlans: [{ floor: 'Floor 6', plans2D: ['Studio layout', '2 bed layout'], plans3D: ['Studio walkthrough'] }],
        reviewBreakdown: { location: 3.8, quietness: 4.3, social: 3.0, storage: 4.5, cleanliness: 4.1 },
        reviews: [
          { title: 'Better space, less community', meta: 'Studio · 2025–26', score: 4, text: 'Feels more adult and less cramped, but you lose the dorm social scene.' }
        ]
      }
    ]
  },
  {
    id: 'ucla',
    name: 'UCLA',
    city: 'Los Angeles, CA',
    heroLabel: 'UCLA campus map preview',
    halls: [
      {
        id: 'deneve',
        name: 'De Neve Plaza',
        category: 'On-campus',
        rating: 4.2,
        reviewCount: 143,
        priceBand: '$$$',
        roomTypes: ['Double', 'Triple'],
        bestFor: 'Freshman social life',
        summary: 'Busy, social, and pretty convenient.',
        imageLabel: 'De Neve exterior image',
        distance: { 'Main Quad': 10, Engineering: 13, Library: 9, Dining: 2, Gym: 7 },
        infrastructure: [{ label: 'Laundry' }, { label: 'Dining nearby' }, { label: 'Study spaces' }],
        fits: [
          { item: 'Mini fridge', score: 84 },
          { item: 'Microwave', score: 69 },
          { item: 'Monitor setup', score: 71 },
          { item: 'Mirror', score: 80 },
          { item: 'Gaming chair', score: 44 }
        ],
        floorPlans: [{ floor: 'Floor 3', plans2D: ['Triple layout'], plans3D: ['Triple walkthrough'] }],
        reviewBreakdown: { location: 4.4, quietness: 3.6, social: 4.5, storage: 3.5, cleanliness: 3.9 },
        reviews: [
          { title: 'Classic freshman dorm feel', meta: 'Triple · 2025–26', score: 4, text: 'Good freshman experience. Space depends heavily on room occupancy.' }
        ]
      }
    ]
  }
];

export function getSchoolById(id: string) {
  return schools.find((school) => school.id === id);
}

export function getHallById(schoolId: string, hallId: string) {
  return schools.find((school) => school.id === schoolId)?.halls.find((hall) => hall.id === hallId);
}
