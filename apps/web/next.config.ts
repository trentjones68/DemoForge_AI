import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { serverActions: { bodySizeLimit: "3mb" } },
  logging: { serverFunctions: false },
};

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD && process.env.VERCEL === "1") {
    const invalid: string[] = [];
    for (const name of ["NEXT_PUBLIC_SUPABASE_URL", "API_BASE_URL"]) {
      const url = URL.parse(process.env[name] ?? "");
      if (!url || url.protocol !== "https:" || url.username || url.password) {
        invalid.push(`${name} must be an HTTPS URL without credentials`);
      }
    }
    if (!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()) {
      invalid.push("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY is required");
    }
    if (invalid.length > 0) {
      throw new Error(`Set the Vercel project environment variables: ${invalid.join("; ")}.`);
    }
  }

  return nextConfig;
}
