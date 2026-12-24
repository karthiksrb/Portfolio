"use client";

import { useEffect, useState } from "react";
import { GitFork, Star, GitBranch, RefreshCw, AlertTriangle } from "lucide-react";

interface Repo {
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

const fallbackRepos: Repo[] = [
  {
    name: "bmsit-smart-chatbot",
    description: "Smart informational chatbot application engineered for BMSIT college queries.",
    html_url: "https://github.com/karthiksrb",
    stargazers_count: 0,
    forks_count: 0,
    language: "Java",
    updated_at: "2026-07-02T12:00:00Z",
  },
  {
    name: "algorithm-visualizer",
    description: "Interactive visualizer designed to demonstrate sorting, searching, and pathfinding algorithms.",
    html_url: "https://github.com/karthiksrb",
    stargazers_count: 0,
    forks_count: 0,
    language: "Java",
    updated_at: "2026-06-15T12:00:00Z",
  },
  {
    name: "medicinal-plant-identification",
    description: "Python application utilizing image classification and feature detection to identify medicinal flora.",
    html_url: "https://github.com/karthiksrb",
    stargazers_count: 0,
    forks_count: 0,
    language: "Python",
    updated_at: "2026-05-20T12:00:00Z",
  },
  {
    name: "learning-management-system",
    description: "Academic LMS portal for managing student courses, grades, and modules, built on ASP.NET.",
    html_url: "https://github.com/karthiksrb",
    stargazers_count: 0,
    forks_count: 0,
    language: "C#",
    updated_at: "2026-04-10T12:00:00Z",
  },
];

export default function GitHubActivity() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  useEffect(() => {
    async function fetchRepos() {
      try {
        setLoading(true);
        const res = await fetch("https://api.github.com/users/karthiksrb/repos?sort=updated&per_page=6");
        
        if (!res.ok) {
          throw new Error(`GitHub API returned status ${res.status}`);
        }
        
        const data = await res.json();
        
        if (Array.isArray(data)) {
          if (data.length === 0) {
            setRepos(fallbackRepos);
            setIsUsingFallback(true);
          } else {
            setRepos(data);
            setIsUsingFallback(false);
          }
        } else {
          throw new Error("Invalid payload format");
        }
      } catch (err) {
        console.error("Error fetching github repos, activating fallback channels...", err);
        setRepos(fallbackRepos);
        setIsUsingFallback(true);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  const getLanguageColor = (lang: string) => {
    switch (lang?.toLowerCase()) {
      case "java":
        return "bg-amber-500";
      case "python":
        return "bg-sky-450";
      case "c#":
        return "bg-emerald-500";
      case "javascript":
        return "bg-yellow-450";
      case "typescript":
        return "bg-indigo-500";
      case "kotlin":
        return "bg-violet-500";
      case "html":
        return "bg-orange-500";
      case "css":
        return "bg-purple-500";
      default:
        return "bg-muted-foreground";
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return "N/A";
      return d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    } catch {
      return "N/A";
    }
  };

  const languagesMap: Record<string, number> = {};
  repos.forEach((r) => {
    if (r.language) {
      languagesMap[r.language] = (languagesMap[r.language] || 0) + 1;
    }
  });
  const totalLangs = Object.values(languagesMap).reduce((a, b) => a + b, 0);

  return (
    <div className="w-full flex flex-col" aria-label="GitHub feed monitor">
      {/* Visual Header */}
      <div className="flex justify-between items-center border-b border-border pb-3 mb-8">
        <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>Repository Sync // Live Check-ins</span>
        </div>
        
        {loading ? (
          <span className="text-[9px] font-mono text-accent flex items-center gap-1">
            <RefreshCw size={9} className="animate-spin" /> SYNCING
          </span>
        ) : isUsingFallback ? (
          <span className="text-[9px] font-mono text-yellow-500 flex items-center gap-1" title="Offline static portfolio backup active">
            <AlertTriangle size={10} /> FALLBACK_BACKUP
          </span>
        ) : (
          <span className="text-[9px] font-mono text-accent font-semibold uppercase tracking-wider">SYNC_SUCCESS</span>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="p-5 rounded-xl border border-border bg-card/20 flex flex-col gap-2 animate-pulse">
              <div className="h-4 w-1/4 bg-border rounded" />
              <div className="h-3 w-2/3 bg-border rounded" />
              <div className="h-3 w-1/5 bg-border rounded mt-2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Languages distribution bar */}
          {totalLangs > 0 && (
            <div className="p-5 rounded-xl border border-border bg-card/20 backdrop-blur-sm flex flex-col gap-3">
              <span className="font-heading text-xs font-bold text-foreground">Language Distribution</span>
              
              <div className="w-full h-1.5 rounded-full bg-border flex overflow-hidden">
                {Object.entries(languagesMap).map(([lang, count]) => {
                  const pct = (count / totalLangs) * 100;
                  return (
                    <div
                      key={lang}
                      style={{ width: `${pct}%` }}
                      className={`${getLanguageColor(lang)}`}
                      title={`${lang}: ${pct.toFixed(0)}%`}
                    />
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 mt-1">
                {Object.entries(languagesMap).map(([lang, count]) => {
                  const pct = (count / totalLangs) * 100;
                  return (
                    <div key={lang} className="flex items-center gap-1.5 text-[10px] font-mono">
                      <span className={`w-2 h-2 rounded-full ${getLanguageColor(lang)}`} />
                      <span className="text-foreground font-semibold">{lang}</span>
                      <span className="text-muted-text">({pct.toFixed(0)}%)</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Repos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-xl border border-border bg-card/30 backdrop-blur-sm flex flex-col gap-3 group hover:border-accent/40 hover:bg-card/75 transition-all duration-300 select-text shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-1.5 text-sm text-foreground font-bold group-hover:text-accent transition-colors truncate max-w-[80%]">
                    <GitBranch size={13} className="text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
                    <span className="font-heading truncate">{repo.name}</span>
                  </div>
                  <span className="text-[9px] font-mono text-muted-foreground border border-border bg-background px-2 py-0.5 rounded shrink-0">
                    {formatDate(repo.updated_at)}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground font-sans leading-relaxed line-clamp-2 select-text flex-1">
                  {repo.description || "No description provided."}
                </p>

                <div className="flex justify-between items-center text-[10px] font-mono mt-3 pt-3 border-t border-border/50">
                  <div className="flex items-center gap-1.5">
                    {repo.language && (
                      <>
                        <span className={`w-2 h-2 rounded-full ${getLanguageColor(repo.language)}`} />
                        <span className="text-muted-foreground">{repo.language}</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Star size={10} />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <GitFork size={10} />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
