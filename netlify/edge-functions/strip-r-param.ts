// SEO fix list, 14 Dec 2026 (section 5): any URL with the old "?_r=" cache-buster
// 301s, in one hop, to the same URL without it. Netlify's _redirects keeps the
// query string on the destination, so a rule there redirected the URL to itself.
export default async (request: Request) => {
  const url = new URL(request.url);
  if (!url.searchParams.has("_r")) return;
  url.searchParams.delete("_r");
  return new Response(null, { status: 301, headers: { Location: url.pathname + url.search + url.hash } });
};

export const config = { path: "/*" };
