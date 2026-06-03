import { createClient } from '@supabase/supabase-js';

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Initialize client only if credentials are present
export const supabase = 
  supabaseUrl && supabaseAnonKey 
    ? createClient(supabaseUrl, supabaseAnonKey) 
    : null;

export async function getCourses(): Promise<Course[]> {
  if (!supabase) {
    console.warn("Supabase credentials missing. Using local mock data.");
    return getMockCourses();
  }

  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error("Supabase query error, returning mock data:", error.message);
      return getMockCourses();
    }

    if (!data || data.length === 0) {
      return getMockCourses();
    }

    return data as Course[];
  } catch (e) {
    console.error("Failed to connect to Supabase, returning mock data:", e);
    return getMockCourses();
  }
}

export function getMockCourses(): Course[] {
  return [
    {
      id: '1',
      title: 'Advanced React Patterns',
      progress: 78,
      icon_name: 'Flame',
      created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      title: 'Intro to WebGL & Shaders',
      progress: 45,
      icon_name: 'Sparkles',
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '3',
      title: 'Rust for Systems Programming',
      progress: 92,
      icon_name: 'Cpu',
      created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '4',
      title: 'Creative Coding with Canvas',
      progress: 15,
      icon_name: 'Palette',
      created_at: new Date().toISOString(),
    },
  ];
}
