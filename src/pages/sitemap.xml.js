export async function GET() {
  const base = 'https://rvamatcha.com';
  const slugs = ['afterglow','grit','sefton','ironclad','blanchards','sugar-twine','riverbend','keffiyeh'];
  const routes = ['','/shops','/best-matcha-richmond','/blog','/advertise',...slugs.map(s=>`/shops/${s}`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r=>`  <url><loc>${base}${r}</loc><changefreq>weekly</changefreq><priority>${r===''?'1.0':'0.8'}</priority></url>`).join('\n')}\n</urlset>`;
  return new Response(xml,{headers:{'Content-Type':'application/xml'}});
}
