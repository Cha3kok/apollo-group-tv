// robots.txt escrito à mão para incluir Content-Signal (contentsignals.org),
// que o MetadataRoute.Robots do Next.js não suporta. Texto igual ao robots.ts
// anterior + uma linha Content-Signal por grupo. Política do dono:
// pesquisa, respostas de IA e treino permitidos.
const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /
Disallow: /private/

User-Agent: OAI-SearchBot
User-Agent: ChatGPT-User
User-Agent: Claude-SearchBot
User-Agent: Claude-User
User-Agent: PerplexityBot
User-Agent: Perplexity-User
User-Agent: Applebot
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /
Disallow: /private/

Host: https://ww1.appoloiptv.com
Sitemap: https://ww1.appoloiptv.com/sitemap.xml
`;

const headers = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "public, max-age=0, s-maxage=3600",
};

export function GET() {
  return new Response(body, { headers });
}

export function HEAD() {
  return new Response(null, { headers });
}
