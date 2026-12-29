/**
 * API service layer for authenticated requests.
 * Handles token management, error handling, and data fetching.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  role: string;
  is_active: boolean;
  is_superuser: boolean;
  created_at: string;
  last_login_at?: string;
  onboarding_complete: boolean;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: AuthUser;
}

interface CodeophobiaAuth {
  access_token: string;
  refresh_token: string;
  user: AuthUser;
  expires_at?: number;
}

// Get authentication data from localStorage
export function getAuthData(): CodeophobiaAuth | null {
  if (typeof window === 'undefined') return null;

  const authData = localStorage.getItem('codeophobia_auth');
  if (authData) {
    try {
      return JSON.parse(authData);
    } catch {
      return null;
    }
  }
  return null;
}

// Get access token
export function getAuthToken(): string | null {
  const auth = getAuthData();
  return auth?.access_token || null;
}

// Check if token is expired
export function isTokenExpired(): boolean {
  const auth = getAuthData();
  if (!auth?.expires_at) return false;
  return Date.now() > auth.expires_at;
}

// Refresh the access token
export async function refreshToken(): Promise<string | null> {
  const auth = getAuthData();
  if (!auth?.refresh_token) return null;

  try {
    const response = await fetch(`${API_URL}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh_token: auth.refresh_token }),
    });

    if (response.ok) {
      const data: AuthTokens = await response.json();

      // Update localStorage with new tokens
      const updatedAuth: CodeophobiaAuth = {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        user: data.user,
        expires_at: Date.now() + (data.expires_in * 1000),
      };
      localStorage.setItem('codeophobia_auth', JSON.stringify(updatedAuth));

      return data.access_token;
    }
  } catch (error) {
    console.error('Failed to refresh token:', error);
  }

  return null;
}

// Base fetch with auth
export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Try to refresh token
    const newToken = await refreshToken();
    if (newToken) {
      headers['Authorization'] = `Bearer ${newToken}`;
    }
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'An error occurred' }));
    throw new Error(error.detail || 'An error occurred');
  }

  return response.json();
}

// Dashboard API functions
export interface DashboardStats {
  xp: number;
  level: number;
  streak: number;
  completedLessons: number;
  totalLessons: number;
  quizzesPassed: number;
  challengesCompleted: number;
}

export interface PassportEntry {
  id: string;
  entry_type: string;
  title: string;
  description?: string;
  verification_status: string;
  verified_at?: string;
  created_at: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  completed: boolean;
  due_date?: string;
}

export async function fetchUserDashboard(): Promise<{
  user: AuthUser;
  stats: DashboardStats;
  passport: PassportEntry[];
  challenges: Challenge[];
}> {
  // Fetch user profile
  const user = await apiFetch<AuthUser>('/api/v1/auth/me');

  // Fetch XP history for stats
  const xpHistory = await apiFetch<any[]>('/api/v1/gamification/xp');

  // Fetch passport entries
  const passport = await apiFetch<PassportEntry[]>('/api/v1/passport');

  // Fetch challenges
  const challenges = await apiFetch<Challenge[]>('/api/v1/challenges');

  // Calculate stats from XP history
  const totalXp = xpHistory.reduce((sum: number, entry: any) => sum + entry.xp_awarded, 0);
  const level = Math.floor(totalXp / 1000) + 1;
  const streak = xpHistory.length > 0 ? xpHistory.length : 0;

  const stats: DashboardStats = {
    xp: totalXp,
    level,
    streak,
    completedLessons: Math.floor(totalXp / 50),
    totalLessons: Math.floor(totalXp / 50) + 10,
    quizzesPassed: Math.floor(totalXp / 100),
    challengesCompleted: passport.filter((p) => p.verification_status === 'verified').length,
  };

  return { user, stats, passport, challenges };
}

export async function fetchLearningOverview(): Promise<{
  courses: any[];
  roadmaps: any[];
  lessons: any[];
}> {
  const [courses, roadmaps, lessons] = await Promise.allSettled([
    apiFetch<any[]>('/api/v1/courses'),
    apiFetch<any[]>('/api/v1/roadmaps'),
    apiFetch<any[]>('/api/v1/lessons'),
  ]);

  return {
    courses: courses.status === 'fulfilled' ? courses.value : [],
    roadmaps: roadmaps.status === 'fulfilled' ? roadmaps.value : [],
    lessons: lessons.status === 'fulfilled' ? lessons.value : [],
  };
}

export async function fetchMentorSession(topic: string): Promise<any> {
  return apiFetch<any>(`/api/v1/mentor/session`, {
    method: 'POST',
    body: JSON.stringify({ topic }),
  });
}

export async function fetchSimulatorScenario(scenarioId: string): Promise<any> {
  return apiFetch<any>(`/api/v1/simulator/${scenarioId}`);
}