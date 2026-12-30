// One entry per site. Every statement comes from the named repository's source on 2026-12-30.
const gh = (r) => `https://github.com/The-Running-Dev/SubZeroDev.${r}`;

export const site = { name: "gitea-setup", title: "Gitea Setup", projects: "Gitea", group: "Developer Tools",
  card: "A private Gitea with a runner, behind a tunnel.",
  headline: "A Private Gitea With Its Own Runner",
  intro: "Deployment files for a private Gitea server: the app, PostgreSQL, a runner for Actions and a Cloudflare Tunnel.",
  picture: (h) => h.flow(["Cloudflare sign-in", "Tunnel", "Gitea", "PostgreSQL and runner"], "No port is published on the host"),
  overview: (h) => h.part("Choices Made in the Files", ["Images pinned by digest.", "Registration off and sign-in required.", "New repositories are private.", "SSH off; Git goes over HTTPS.", "The database is on an internal network."]),
  docs: (h) => h.head("Values It Needs") + h.table([["GITEA_DOMAIN", "The host name"], ["DB_PASSWORD, SECRET_KEY, INTERNAL_TOKEN, LFS_JWT_SECRET", "Generated secrets"], ["ADMIN_EMAIL, ADMIN_PASSWORD", "The first administrator"], ["RUNNER_TOKEN", "Registers the runner"], ["TUNNEL_TOKEN", "Connects the tunnel"]]) + h.head("Limits") + h.p("Cloudflare's free plan limits a request body to 100 MB, so a larger push over HTTPS is refused. Changing an image means changing the pin, then redeploying the stack.") };
