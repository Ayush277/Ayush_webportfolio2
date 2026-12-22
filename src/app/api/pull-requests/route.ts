// Public pull requests to other people's repositories, from GitHub's search API.
// No token needed. The response is cached and refreshed at most once an hour; if
// a refresh fails, the last good copy keeps being served.
export const dynamic = "force-static";
export const revalidate = 3600;

const QUERY = "author:Ayush277 type:pr is:public -user:Ayush277";

type SearchItem = {
  id: number;
  title: string;
  html_url: string;
  repository_url: string;
  state: "open" | "closed";
  created_at: string;
  closed_at: string | null;
  pull_request?: { merged_at: string | null };
};

async function fetchPullRequests() {
  const url = `https://api.github.com/search/issues?q=${encodeURIComponent(QUERY)}&sort=created&order=desc&per_page=100`;
  const res = await fetch(url, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-site" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`GitHub search failed: ${res.status}`);
  const json = (await res.json()) as { items: SearchItem[] };

  return json.items
    .map((item) => {
      const mergedAt = item.pull_request?.merged_at ?? null;
      return {
        id: item.id,
        title: item.title,
        url: item.html_url,
        repo: item.repository_url.split("/").slice(-2).join("/"),
        state: mergedAt ? "merged" : item.state,
        date: mergedAt ?? item.closed_at ?? item.created_at,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function GET() {
  try {
    return Response.json({ prs: await fetchPullRequests() });
  } catch (error) {
    // A build must not fail because GitHub is unreachable or rate limiting.
    if (process.env.NEXT_PHASE === "phase-production-build") {
      return Response.json({ prs: null });
    }
    throw error;
  }
}
