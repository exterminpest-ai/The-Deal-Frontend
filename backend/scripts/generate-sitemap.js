import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendDir = path.resolve(__dirname, '..');
const frontendPublicDir = path.resolve(__dirname, '../../frontend/public');
const dbPath = path.join(backendDir, 'db.json');

const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const baseUrl = 'https://thedealdistrict.pk';
const today = new Date().toISOString().split('T')[0];

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n';
xml += '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n';

const coreRoutes = [
  { path: '', priority: '1.0', changefreq: 'daily' },
  { path: 'shop', priority: '0.9', changefreq: 'daily' },
  { path: 'contact', priority: '0.7', changefreq: 'monthly' },
  { path: 'track', priority: '0.6', changefreq: 'monthly' },
  { path: 'shop?category=electronics', priority: '0.8', changefreq: 'weekly' },
  { path: 'shop?category=fashion', priority: '0.8', changefreq: 'weekly' },
  { path: 'shop?category=beauty', priority: '0.8', changefreq: 'weekly' },
  { path: 'shop?category=home', priority: '0.8', changefreq: 'weekly' },
  { path: 'shop?category=toys', priority: '0.8', changefreq: 'weekly' },
  { path: 'shop?category=christmas', priority: '0.8', changefreq: 'weekly' }
];

coreRoutes.forEach(r => {
  xml += '  <url>\n';
  xml += `    <loc>${baseUrl}${r.path ? '/' + r.path : '/'}</loc>\n`;
  xml += `    <lastmod>${today}</lastmod>\n`;
  xml += `    <changefreq>${r.changefreq}</changefreq>\n`;
  xml += `    <priority>${r.priority}</priority>\n`;
  xml += '  </url>\n';
});

(db.products || []).forEach(p => {
  const safeImg = (p.image || '').replace(/&/g, '&amp;');
  const safeName = (p.name || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeDesc = (p.description || p.name || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  xml += '  <url>\n';
  xml += `    <loc>${baseUrl}/product/${p.id}</loc>\n`;
  xml += `    <lastmod>${today}</lastmod>\n`;
  xml += `    <changefreq>weekly</changefreq>\n`;
  xml += `    <priority>0.85</priority>\n`;
  if (safeImg) {
    xml += '    <image:image>\n';
    xml += `      <image:loc>${safeImg}</image:loc>\n`;
    xml += `      <image:title>${safeName}</image:title>\n`;
    xml += `      <image:caption>${safeDesc}</image:caption>\n`;
    xml += '    </image:image>\n';
  }
  xml += '  </url>\n';
});

xml += '</urlset>\n';

const publicDir = frontendPublicDir;
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf8');
console.log(`Generated sitemap.xml with ${(db.products || []).length + coreRoutes.length} URLs successfully.`);
