import { getOrCreateUser, getUserUsageCount } from "./supabase";
import { checkRateLimit } from "./redis";

export type UserTier = "anonymous" | "free" | "admin";

export interface AccessResult {
  allowed: boolean;
  tier: UserTier;
  usageCount: number;
  maxUsage: number;
  requiresLogin: boolean;
  requiresUpgrade: boolean;
  message?: string;
}

export async function checkAccess(
  userId: string | null,
  ip: string
): Promise<AccessResult> {
  if (!userId) {
    const { allowed } = await checkRateLimit(ip);
    return {
      allowed,
      tier: "anonymous",
      usageCount: allowed ? 0 : 1,
      maxUsage: 1,
      requiresLogin: !allowed,
      requiresUpgrade: false,
      message: allowed
        ? undefined
        : "You've used your free analysis. Sign in to continue.",
    };
  }

  const user = await getOrCreateUser(userId);

  if (user?.role === "admin") {
    return {
      allowed: true,
      tier: "admin",
      usageCount: 0,
      maxUsage: Infinity,
      requiresLogin: false,
      requiresUpgrade: false,
    };
  }

  const usageCount = await getUserUsageCount(userId);
  const maxUsage = 1;
  const allowed = usageCount < maxUsage;

  return {
    allowed,
    tier: "free",
    usageCount,
    maxUsage,
    requiresLogin: false,
    requiresUpgrade: !allowed,
    message: allowed
      ? undefined
      : "You've used your free analysis. Upgrade to Pro for unlimited access.",
  };
}
