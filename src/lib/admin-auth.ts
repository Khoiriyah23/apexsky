import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

export function useAdminSession() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  return session; // undefined = still loading, null = no session, Session = logged in
}

export async function getSessionOnce() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function signOutAdmin() {
  await supabase.auth.signOut();
}