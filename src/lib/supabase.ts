import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = 
  process.env.SUPABASE_SERVICE_ROLE_KEY || 
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY || 
  "";

function getSupabaseClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseServiceKey || supabaseUrl === "your_supabase_url") {
    console.warn("⚠️ Missing Supabase environment variables! DB operations will fail.");
    return null;
  }
  return createClient(supabaseUrl, supabaseServiceKey);
}

// eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
let supabase: SupabaseClient | null = null;

export function getSupabase() {
  if (supabase === null) {
    supabase = getSupabaseClient();
  }
  return supabase;
}

export interface UserRecord {
  id: string;
  clerk_id: string;
  role: "user" | "admin";
  created_at: string;
}

export interface UsageRecord {
  id: string;
  clerk_user_id: string;
  created_at: string;
  ats_score: number | null;
}

export async function getOrCreateUser(clerkId: string): Promise<UserRecord | null> {
  const client = getSupabase();
  if (!client) return null;

  const { data: existing } = await client
    .from("users")
    .select("*")
    .eq("clerk_id", clerkId)
    .single();

  if (existing) return existing as UserRecord;

  const { data: created, error } = await client
    .from("users")
    .insert({ clerk_id: clerkId, role: "user" })
    .select()
    .single();

  if (error) {
    console.error("Failed to create user:", error);
    return null;
  }

  return created as UserRecord;
}

export async function getUserUsageCount(clerkId: string): Promise<number> {
  const client = getSupabase();
  if (!client) return 0;

  const { count } = await client
    .from("usage")
    .select("*", { count: "exact", head: true })
    .eq("clerk_user_id", clerkId);

  return count ?? 0;
}

export async function logUsage(
  clerkId: string,
  atsScore: number | null
): Promise<void> {
  const client = getSupabase();
  if (!client) return;

  await client.from("usage").insert({
    clerk_user_id: clerkId,
    ats_score: atsScore,
  });
}
