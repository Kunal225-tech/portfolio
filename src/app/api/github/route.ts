import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubRepoSummary {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  language: string | null;
  updatedAt: string;
}

export interface GithubActivityResponse {
  source: "live" | "fallback";
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalContributions: number;
  contributions: ContributionDay[];
  repos: GithubRepoSummary[];
}

const CURATED_REPOS: GithubRepoSummary[] = [
  {
    name: "WorkNear",
    description:
      "Location-based local job marketplace with Next.js, TypeScript, NextAuth v5, and MongoDB 2dsphere search.",
    url: "https://github.com/Kunal225-tech/WorkNear",
    stars: 0,
    language: "TypeScript",
    updatedAt: "2026-07-01T00:00:00Z",
  },
  {
    name: "MoodLogs",
    description:
      "AI-powered mental wellness platform with React, Express, MongoDB, Node-Cron, and Google Gemini API.",
    url: "https://github.com/Kunal225-tech/MoodLogs",
    stars: 0,
    language: "JavaScript",
    updatedAt: "2026-09-01T00:00:00Z",
  },
  {
    name: "GovGuide-Bihar",
    description:
      "Bilingual AI-powered civic welfare discovery & deterministic eligibility platform using React, Express, FastAPI, Qdrant, and Gemini.",
    url: "https://github.com/Kunal225-tech/GovGuide-Bihar",
    stars: 0,
    language: "TypeScript",
    updatedAt: "2026-10-01T00:00:00Z",
  },
  {
    name: "InventoryManagement",
    description:
      "Native Android inventory management application built with Kotlin and XML.",
    url: "https://github.com/Kunal225-tech/InventoryManagement",
    stars: 0,
    language: "Kotlin",
    updatedAt: "2026-07-01T00:00:00Z",
  },
];

function buildDeterministicFallback(): GithubActivityResponse {
  const days: ContributionDay[] = [];
  const today = new Date();
  const totalDays = 364;
  let totalContributions = 0;

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const seed = (i * 2654435761) % 100;
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const level: 0 | 1 | 2 | 3 | 4 =
      seed < (isWeekend ? 48 : 30)
        ? 0
        : seed < 60
          ? 1
          : seed < 80
            ? 2
            : seed < 93
              ? 3
              : 4;
    const count = level === 0 ? 0 : level * 2 + (seed % 2);
    totalContributions += count;
    days.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }

  return {
    source: "fallback",
    username: PROFILE.githubUsername,
    profileUrl: PROFILE.links.github,
    publicRepos: 19,
    followers: 0,
    totalContributions,
    contributions: days,
    repos: CURATED_REPOS,
  };
}

export async function GET() {
  const username = PROFILE.githubUsername;

  try {
    const [userRes, reposRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=4`,
        {
          headers: { Accept: "application/vnd.github+json" },
          next: { revalidate: 3600 },
        }
      ),
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
        {
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!contribRes.ok) {
      return NextResponse.json(buildDeterministicFallback());
    }

    const contribJson = await contribRes.json();
    const userJson = userRes.ok ? await userRes.json() : null;
    const reposJson = reposRes.ok ? await reposRes.json() : null;

    const contributions: ContributionDay[] = Array.isArray(
      contribJson?.contributions
    )
      ? contribJson.contributions.slice(-364).map(
          (item: { date: string; count: number; level: number }) => ({
            date: item.date,
            count: item.count ?? 0,
            level: Math.min(4, Math.max(0, item.level ?? 0)) as
              | 0
              | 1
              | 2
              | 3
              | 4,
          })
        )
      : [];

    if (contributions.length === 0) {
      return NextResponse.json(buildDeterministicFallback());
    }

    const totalContributions =
      typeof contribJson?.total?.lastYear === "number"
        ? contribJson.total.lastYear
        : contributions.reduce((acc, d) => acc + d.count, 0);

    const repos: GithubRepoSummary[] =
      Array.isArray(reposJson) && reposJson.length > 0
        ? reposJson.map(
            (r: {
              name: string;
              description: string | null;
              html_url: string;
              stargazers_count: number;
              language: string | null;
              updated_at: string;
            }) => ({
              name: r.name,
              description: r.description,
              url: r.html_url,
              stars: r.stargazers_count ?? 0,
              language: r.language,
              updatedAt: r.updated_at,
            })
          )
        : CURATED_REPOS;

    const payload: GithubActivityResponse = {
      source: "live",
      username,
      profileUrl: userJson?.html_url ?? PROFILE.links.github,
      publicRepos: userJson?.public_repos ?? 19,
      followers: userJson?.followers ?? 0,
      totalContributions,
      contributions,
      repos,
    };

    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(buildDeterministicFallback());
  }
}
