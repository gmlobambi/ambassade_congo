"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function CitizenLogout({ className = "" }: { className?: string }) {
  const router = useRouter();
  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }
  return (
    <button onClick={logout} className={className || "text-sm font-medium text-ink/60 hover:text-congo-red"}>
      Se déconnecter
    </button>
  );
}
