import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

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

  const payload = {
    id: String(formData.get('id') ?? '').trim(),
    name: String(formData.get('name') ?? '').trim(),
    city: String(formData.get('city') ?? '').trim(),
    hero_label: String(formData.get('heroLabel') ?? '').trim(),
    is_featured: String(formData.get('isFeatured') ?? '') === 'true',
  };

  const { error } = await supabase.from('schools').upsert(payload);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.redirect(new URL('/admin', request.url), 303);
}
