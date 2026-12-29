// ⚡ Bolt: Fetch GitHub stats directly on the server to avoid client-side waterfalls and reduce JS bundle size.
async function getGithubContributions() {
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
          }
        }
      }
    }
  `;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: { login: process.env.GITHUB_USERNAME },
      }),
      next: { revalidate: 21600 },
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;
  } catch {
    return null;
  }
}

export default async function GithubActivity({ username }: { username: string }) {
  const total = await getGithubContributions();

  return (
    <div className="grid min-w-0 gap-6 p-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-12 lg:p-8">
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-wider">GitHub Activity</p>
        {total !== null && (
          <p className="mt-4 font-display text-6xl font-semibold tracking-tight tabular-nums">{total.toLocaleString("en-US")}</p>
        )}
        <p className="mt-2 text-sm text-fg-muted">{total !== null ? "contributions in the last 12 months" : "Contributions in the last 12 months"}</p>
      </div>

      <div
        className="no-scrollbar overflow-x-auto"
        tabIndex={0}
        role="region"
        aria-label="GitHub contribution chart"
      >
        {/* ⚡ Bolt: Deferred loading of off-screen chart image to improve initial LCP & bandwidth */}
        <img
          src={`https://ghchart.rshah.org/2448c9/${username}`}
          alt={`${username}'s GitHub contribution chart`}
          className="w-full min-w-[600px]"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
