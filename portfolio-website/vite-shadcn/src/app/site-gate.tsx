// src/app/site-gate.tsx
//
// DEV-OWNED (Integration Mode). The whole site sits behind <PasswordGate> until
// the visitor enters the shared login + password. Once unlocked it stays open
// in that browser (localStorage) until the credentials change.
//
// ⚠️ Client-side only: keeps casual visitors and crawlers out, but everything
// still ships in the JS bundle. Do not rely on it for truly secret content.
//
// Credentials are stored only as SHA-256("login:password").
// Current: author / ux2027. To change, generate a new hash:
//   node -e "console.log(require('crypto').createHash('sha256').update('LOGIN:PASSWORD').digest('hex'))"
// and replace ACCESS_HASH below.

import { useState, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { PasswordGate } from "@/shared/ui/password-gate";

const ACCESS_HASH = "f0a75cb18bc6eb6d1c2c9311f211f23d919c72b0691edf96649273bdb3d591c7";
const STORAGE_KEY = "portfolio:site-access";

function readUnlocked(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === ACCESS_HASH;
  } catch {
    return false;
  }
}

function rememberUnlocked() {
  try {
    localStorage.setItem(STORAGE_KEY, ACCESS_HASH);
  } catch {
    /* storage unavailable (private mode) — stays unlocked for this tab only */
  }
}

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

// Pages that stay public: recruiters, ATS tools and AI agents can't log in.
// Everything else (case studies etc.) stays behind the wall. Files under
// /cv/* (PDF, DOCX, MD) are static assets and never pass through this gate.
const PUBLIC_PATHS = ["/cv"];

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function SiteGate({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [unlocked, setUnlocked] = useState(readUnlocked);
  const [error, setError] = useState<string>();
  const [pending, setPending] = useState(false);

  const handleSubmit = async (login: string, password: string) => {
    setPending(true);
    setError(undefined);
    const ok = (await sha256(`${login}:${password}`)) === ACCESS_HASH;
    setPending(false);
    if (ok) {
      rememberUnlocked();
      setUnlocked(true);
    } else {
      setError("Wrong login or password");
    }
  };

  return (
    <PasswordGate locked={!unlocked && !isPublicPath(pathname)} error={error} pending={pending} onSubmit={handleSubmit}>
      {children}
    </PasswordGate>
  );
}
