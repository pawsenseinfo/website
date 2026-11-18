// Sosyal paylaşım görselini (public/og.png, 1200x630) üretir.
// Çalıştırma: npm run og
import sharp from 'sharp';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ff9a4a" stop-opacity="0.55"/>
      <stop offset="0.5" stop-color="#ff7d5c" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#ff7d5c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ring" x1="0" x2="1">
      <stop offset="0" stop-color="#ffb24d"/>
      <stop offset="1" stop-color="#ff7d5c"/>
    </linearGradient>
    <linearGradient id="body" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#39435a"/>
      <stop offset="0.5" stop-color="#1c2332"/>
      <stop offset="1" stop-color="#0f141e"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0d13"/>
  <ellipse cx="900" cy="400" rx="520" ry="260" fill="url(#glow)"/>
  <g fill="none" stroke="url(#ring)">
    <ellipse cx="900" cy="430" rx="150" ry="55" stroke-width="2" opacity="0.7"/>
    <ellipse cx="900" cy="430" rx="270" ry="100" stroke-width="2" opacity="0.45"/>
    <ellipse cx="900" cy="430" rx="400" ry="148" stroke-width="2" opacity="0.25"/>
  </g>
  <ellipse cx="900" cy="434" rx="96" ry="19" fill="#000" opacity="0.55"/>
  <rect x="826" y="282" width="148" height="148" rx="44" fill="url(#body)" stroke="#ffffff" stroke-opacity="0.2"/>
  <circle cx="900" cy="356" r="42" fill="#0a0d13" stroke="url(#ring)" stroke-width="4"/>
  <circle cx="900" cy="356" r="5" fill="#ffb24d"/>

  <circle cx="86" cy="96" r="9" fill="#ffb24d"/>
  <text x="108" y="108" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="600" fill="#f3f5f8">PawSense</text>
  <text font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="700" fill="#f3f5f8" letter-spacing="-2">
    <tspan x="76" y="300">Kapı açık kalsın,</tspan>
    <tspan x="76" y="392" fill="#b4bcc9">patiler dışarıda.</tspan>
  </text>
  <text x="78" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#9ba4b3">Yakında. Bekleme listesi açık.</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('public/og.png yazıldı');
