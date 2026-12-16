"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { roles, type RoleId } from "@/content/roles";

type Site = { role: RoleId; setRole: (r: RoleId) => void; marketing: boolean; setMarketing: (v: boolean) => void };
const Ctx = createContext<Site | null>(null);

const setParam = (key: string, value: string | null) => {
  const url = new URL(location.href);
  if (value) url.searchParams.set(key, value);
  else url.searchParams.delete(key);
  history.replaceState(history.state, "", url);
};

/** Shares the chosen role and the marketing view, and keeps both in the link so they can be sent to someone. */
export function SiteState({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<RoleId>("equity");
  const [marketing, setMarketingState] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const r = q.get("role");
    if (r && r in roles) setRoleState(r as RoleId);
    if (q.get("marketing") === "on") setMarketingState(true);
  }, []);

  const setRole = useCallback((r: RoleId) => {
    setRoleState(r);
    setParam("role", r === "equity" ? null : r);
  }, []);
  const setMarketing = useCallback((v: boolean) => {
    setMarketingState(v);
    setParam("marketing", v ? "on" : null);
  }, []);

  return <Ctx value={{ role, setRole, marketing, setMarketing }}>{children}</Ctx>;
}

export const useSite = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite must be used inside SiteState");
  return v;
};
