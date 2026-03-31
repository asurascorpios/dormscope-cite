import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  const formData = await request.formData();
  const schoolId = String(formData.get('schoolId') ?? '').trim();
  const hallId = String(formData.get('hallId') ?? '').trim();

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.redirect(new URL(`/schools/${schoolId}/halls/${hallId}`, request.url), 303);
  }

  const payload = {
    hall_id: hallId,
    title: String(formData.get('title') ?? '').trim(),
    meta: String(formData.get('meta') ?? '').trim(),
    score: Number(formData.get('score') ?? 0),
    text: String(formData.get('text') ?? '').trim(),
  };

  const { error } = await supabase.from('reviews').insert(payload);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.redirect(new URL(`/schools/${schoolId}/halls/${hallId}?saved=review`, request.url), 303);
}
