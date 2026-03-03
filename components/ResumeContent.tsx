"use client";

import { PortfolioData } from "@/lib/types";

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-3">
      <h2
        style={{
          fontFamily: "'EB Garamond', serif",
          color: "var(--text-primary)",
          fontSize: "1rem",
          fontWeight: 600,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        {title}
      </h2>
      <div className="section-rule" />
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <p
      style={{
        color: "var(--text-muted)",
        fontSize: "0.8rem",
        fontStyle: "italic",
        fontFamily: "'EB Garamond', serif",
        padding: "0.5rem 0",
      }}
    >
      {message}
    </p>
  );
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  try {
    const parts = dateStr.split("-");
    if (parts.length === 2) {
      return new Date(`${dateStr}-01`).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    }
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function ResumeContent({ data }: { data: PortfolioData }) {
  const { profile, experience, projects, skills, certifications } = data;

  const skillsByCategory = skills.reduce((acc, skill) => {
    const cat = skill.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <main className="w-full">
      <section id="about" className="mb-8 fade-in fade-in-delay-1">
        <SectionHeader title="About" />
        {profile.bio ? (
          <p
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.65,
              fontFamily: "'EB Garamond', serif",
              fontSize: "0.88rem",
            }}
          >
            {profile.bio}
          </p>
        ) : (
          <EmptyState message="No bio provided." />
        )}
      </section>

      <section id="experience" className="mb-8 fade-in fade-in-delay-2">
        <SectionHeader title="Experience" />
        {experience && experience.length > 0 ? (
          <div>
            {experience.map((exp, i) => (
              <div key={exp._id} style={{ paddingBottom: "0.75rem", marginBottom: "0.75rem" }}>
                <div className="flex items-start justify-between gap-2 mb-0.5">
                  <div>
                    <span
                      style={{
                        fontFamily: "'EB Garamond', serif",
                        color: "var(--text-primary)",
                        fontSize: "1rem",
                        fontWeight: 600,
                      }}
                    >
                      {exp.role}
                    </span>
                    <span
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "0.88rem",
                        fontFamily: "'EB Garamond', serif",
                        fontStyle: "italic",
                      }}
                    >
                      {" "}— {exp.company}
                    </span>
                  </div>
                  <span
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.72rem",
                      fontFamily: "'JetBrains Mono', monospace",
                      whiteSpace: "nowrap",
                      marginTop: "0.2rem",
                    }}
                  >
                    {formatDate(exp.start)} – {exp.current ? "Present" : formatDate(exp.end || "")}
                  </span>
                </div>

                {exp.location && (
                  <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginBottom: "0.4rem" }}>
                    {exp.location}
                  </p>
                )}

                {exp.description && (
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.88rem",
                      lineHeight: 1.65,
                      fontFamily: "'EB Garamond', serif",
                      marginTop: "0.4rem",
                    }}
                  >
                    {exp.description}
                  </p>
                )}

                {exp.highlights && exp.highlights.length > 0 && (
                  <ul style={{ paddingLeft: "1rem", marginTop: "0.4rem" }}>
                    {exp.highlights.map((point, j) => (
                      <li
                        key={j}
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: "0.85rem",
                          lineHeight: 1.65,
                          fontFamily: "'EB Garamond', serif",
                          listStyleType: "disc",
                          marginBottom: "0.2rem",
                        }}
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                {i < experience.length - 1 && (
                  <div style={{ borderTop: "1px dashed var(--border)", marginTop: "0.75rem" }} />
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message="No experience listed yet." />
        )}
      </section>

      <section id="projects" className="mb-8 fade-in fade-in-delay-2">
        <SectionHeader title="Projects" />
        {projects && projects.length > 0 ? (
          <div>
            {projects.map((project, i) => (
              <div key={project._id} style={{ paddingBottom: "0.75rem", marginBottom: "0.75rem" }}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        fontFamily: "'EB Garamond', serif",
                        color: "var(--text-primary)",
                        fontSize: "1rem",
                        fontWeight: 600,
                      }}
                    >
                      {project.title}
                    </span>
                    <div className="flex gap-1.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--text-muted)" }}
                          className="hover:opacity-70 transition-opacity"
                          title="GitHub"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                          </svg>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--text-muted)" }}
                          className="hover:opacity-70 transition-opacity"
                          title="Live site"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {project.description && (
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.88rem",
                      lineHeight: 1.65,
                      fontFamily: "'EB Garamond', serif",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {project.description}
                  </p>
                )}

                {project.tech && project.tech.length > 0 && (
                  <div className="flex flex-wrap gap-0.5">
                    {project.tech.map((t) => (
                      <span key={t} className="skill-tag">{t}</span>
                    ))}
                  </div>
                )}

                {i < projects.length - 1 && (
                  <div style={{ borderTop: "1px dashed var(--border)", marginTop: "0.75rem" }} />
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message="No projects listed yet." />
        )}
      </section>

      <section id="skills" className="mb-8 fade-in fade-in-delay-3">
        <SectionHeader title="Skills" />
        {skills && skills.length > 0 ? (
          <div className="flex flex-col gap-2">
            {Object.entries(skillsByCategory).map(([category, items]) => (
              <div key={category} className="flex gap-3 items-baseline">
                <span
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    fontFamily: "'DM Sans', sans-serif",
                    minWidth: "7rem",
                    letterSpacing: "0.02em",
                    flexShrink: 0,
                  }}
                >
                  {category}
                </span>
                <div className="flex flex-wrap gap-0.5">
                  {items.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message="No skills listed yet." />
        )}
      </section>

      <section id="certifications" className="mb-8 fade-in fade-in-delay-4">
        <SectionHeader title="Certifications" />
        {certifications && certifications.length > 0 ? (
          <div>
            {certifications.map((cert, i) => (
              <div key={cert._id} style={{ paddingBottom: "0.5rem", marginBottom: "0.5rem" }}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      style={{
                        fontFamily: "'EB Garamond', serif",
                        color: "var(--text-primary)",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                      }}
                    >
                      {cert.name}
                    </span>
                    <span
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "0.85rem",
                        fontFamily: "'EB Garamond', serif",
                        fontStyle: "italic",
                      }}
                    >
                      {" "}— {cert.issuer}
                    </span>
                  </div>
                  <span
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.72rem",
                      fontFamily: "'JetBrains Mono', monospace",
                      whiteSpace: "nowrap",
                      marginTop: "0.15rem",
                    }}
                  >
                    {formatDate(cert.date)}
                  </span>
                </div>

                {cert.credentialId && (
                  <p style={{ color: "var(--text-muted)", fontSize: "0.72rem", fontFamily: "'JetBrains Mono', monospace" }}>
                    ID: {cert.credentialId}
                  </p>
                )}

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--link)", fontSize: "0.75rem" }}
                    className="hover:underline"
                  >
                    View credential →
                  </a>
                )}

                {i < certifications.length - 1 && (
                  <div style={{ borderTop: "1px dashed var(--border)", marginTop: "0.5rem" }} />
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message="No certifications listed yet." />
        )}
      </section>
    </main>
  );
}