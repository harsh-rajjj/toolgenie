import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function trackPageView(toolSlug: string): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('page_views').insert({ tool_slug: toolSlug });
  } catch {
    // Silently fail - analytics should never break the app
  }
}

export async function submitFeedback(name: string, email: string, message: string): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('feedback').insert({ name, email, message });
    return !error;
  } catch {
    return false;
  }
}
