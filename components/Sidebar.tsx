"use client";

import { Profile } from "@/lib/types";

function InitialsAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="avatar-placeholder w-full aspect-square rounded-lg flex items-center justify-center"
      style={{ border: "1px solid var(--border)" }}
    >
      <span
        style={{
          fontFamily: "'EB Garamond', serif",
          color: "var(--text-muted)",
          fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
          fontWeight: 500,
          letterSpacing: "0.05em",
        }}
      >
        {initials}
      </span>
    </div>
  );
}

export default function Sidebar({ profile }: { profile: Profile }) {
  const links = [
    profile.email && {
      label: profile.email,
      href: `mailto:${profile.email}`,
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
    profile.github && {
      label: profile.github.replace("https://github.com/", "github.com/"),
      href: profile.github,
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    profile.linkedin && {
      label: profile.linkedin.replace(/^(https?:\/\/)?(www\.)?linkedin\.com\/in\//, "linkedin.com/in/"),
      href: profile.linkedin.startsWith("http") ? profile.linkedin : `https://${profile.linkedin}`,
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    profile.website && {
      label: profile.website.replace(/^https?:\/\//, ""),
      href: profile.website,
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
  ].filter(Boolean) as { label: string; href: string; icon: React.ReactNode }[];

  return (
    <aside className="w-full">
      {profile.avatar ? (
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-full aspect-square object-cover rounded-lg"
          style={{ border: "1px solid var(--border)", marginBottom: "10px" }}
        />
      ) : (
        <img
          src="/Zein_Formal.jpg"
          alt={profile.name}
          className="w-full aspect-square object-cover rounded-lg"
          style={{ border: "1px solid var(--border)", marginBottom: "10px" }}
        />
      )}

      <div className="fade-in fade-in-delay-1">
        <h1
          style={{
            fontFamily: "'EB Garamond', serif",
            color: "var(--text-primary)",
            fontSize: "1.35rem",
            fontWeight: 600,
            lineHeight: 1.2,
            marginBottom: "0.2rem",
          }}
        >
          {profile.name}
        </h1>
        <p
          style={{
            color: "var(--accent)",
            fontSize: "0.78rem",
            fontWeight: 500,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: "0.6rem",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {profile.title}
        </p>
      </div>

      {profile.location && (
        <div
          className="flex items-center gap-1.5 mb-4 fade-in fade-in-delay-2"
          style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{profile.location}</span>
        </div>
      )}

      <div style={{ borderTop: "1px solid var(--border)", marginBottom: "0.75rem" }} />

      <div className="flex flex-col gap-0.5 fade-in fade-in-delay-3">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-link"
          >
            <span style={{ color: "var(--text-muted)", flexShrink: 0 }}>{link.icon}</span>
            <span className="truncate">{link.label}</span>
          </a>
        ))}
      </div>

    </aside>
  );
}
