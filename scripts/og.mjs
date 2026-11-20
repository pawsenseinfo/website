// Sosyal paylaşım görselini (public/og.png, 1200x630) ve telefon simgesini
// (public/apple-touch-icon.png) üretir.
// Çalıştırma: npm run og
// Sitedeki görünümü taklit eder: siyah zemin, sağda oluklu cam panel ve cihaz.
// Cihaz çizimi src/components/Device.astro ile aynı; orası değişirse burayı da güncelleyin.
import sharp from 'sharp';

const holes = Array.from({ length: 7 }, (_, i) => `<circle cx="${96 + i * 8}" cy="181.5" r="1.9"/>`).join('');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <clipPath id="pane"><rect x="700" y="46" width="454" height="538" rx="38"/></clipPath>
    <radialGradient id="lime" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#d4ff4f"/>
      <stop offset="0.4" stop-color="#c6ff3d" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#c6ff3d" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="green" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#22e06a"/>
      <stop offset="0.42" stop-color="#22e06a" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#22e06a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="deep" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#0fa958"/>
      <stop offset="1" stop-color="#0fa958" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="rib" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0.26"/>
      <stop offset="0.07" stop-color="#fff" stop-opacity="0.07"/>
      <stop offset="0.25" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.88" stop-color="#000" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.44"/>
    </linearGradient>
    <pattern id="ribs" x="700" y="0" width="24" height="630" patternUnits="userSpaceOnUse">
      <rect width="24" height="630" fill="url(#rib)"/>
    </pattern>
    <linearGradient id="vignette" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0.5"/>
      <stop offset="0.22" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.75" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.6"/>
    </linearGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>

    <linearGradient id="body" x1="0.1" y1="0" x2="0.7" y2="1">
      <stop offset="0" stop-color="#4a4a52"/><stop offset="0.45" stop-color="#202024"/><stop offset="1" stop-color="#0c0c0e"/>
    </linearGradient>
    <linearGradient id="edge" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.7"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.08"/><stop offset="1" stop-color="#fff" stop-opacity="0.02"/>
    </linearGradient>
    <linearGradient id="face" x1="0" y1="0" x2="0.5" y2="1">
      <stop offset="0" stop-color="#17171a"/><stop offset="1" stop-color="#0a0a0b"/>
    </linearGradient>
    <linearGradient id="alu" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#f4f4f7"/><stop offset="0.35" stop-color="#a9a9b2"/><stop offset="0.6" stop-color="#dcdce2"/><stop offset="1" stop-color="#75757e"/>
    </linearGradient>
    <radialGradient id="well" cx="0.42" cy="0.38" r="0.75">
      <stop offset="0" stop-color="#3a3a40"/><stop offset="0.6" stop-color="#17171a"/><stop offset="1" stop-color="#060607"/>
    </radialGradient>
    <pattern id="mesh" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45 120 132)">
      <path d="M0 0H3.4M0 0V3.4" stroke="#c9c9d1" stroke-width="0.85" stroke-opacity="0.75"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="#0b0b0c"/>

  <!-- oluklu cam panel -->
  <g clip-path="url(#pane)">
    <rect x="700" y="46" width="454" height="538" fill="#07140c"/>
    <ellipse cx="960" cy="230" rx="250" ry="250" fill="url(#lime)"/>
    <ellipse cx="820" cy="460" rx="260" ry="260" fill="url(#green)"/>
    <ellipse cx="1080" cy="520" rx="220" ry="220" fill="url(#deep)"/>
    <rect x="700" y="46" width="454" height="538" fill="url(#ribs)"/>
    <rect x="700" y="46" width="454" height="538" fill="url(#vignette)"/>
  </g>
  <rect x="700.5" y="46.5" width="453" height="537" rx="37.5" fill="none" stroke="#fff" stroke-opacity="0.14"/>

  <!-- cihaz -->
  <ellipse cx="930" cy="470" rx="150" ry="34" fill="#000" opacity="0.6" filter="url(#soft)"/>
  <g transform="translate(747 127) scale(1.52) rotate(-6 120 120)">
    <rect x="30" y="36" width="180" height="180" rx="54" fill="#050506"/>
    <rect x="30" y="26" width="180" height="180" rx="54" fill="url(#body)"/>
    <rect x="30.75" y="26.75" width="178.5" height="178.5" rx="53.25" fill="none" stroke="url(#edge)" stroke-width="1.5"/>
    <rect x="44" y="40" width="152" height="152" rx="42" fill="url(#face)" stroke="#000" stroke-opacity="0.6"/>
    <rect x="80" y="51" width="80" height="27" rx="13.5" fill="#060607" stroke="#fff" stroke-opacity="0.09"/>
    <circle cx="103" cy="64.5" r="9.5" fill="#030304" stroke="#6a6a74" stroke-width="1.6"/>
    <circle cx="103" cy="64.5" r="6.4" fill="#12240c"/>
    <circle cx="103" cy="64.5" r="2.6" fill="#000"/>
    <ellipse cx="100.4" cy="61.8" rx="2.4" ry="1.3" transform="rotate(-35 100.4 61.8)" fill="#fff" fill-opacity="0.6"/>
    <circle cx="142" cy="64.5" r="5" fill="#c6ff3d" fill-opacity="0.16"/>
    <circle cx="142" cy="64.5" r="2.2" fill="#c6ff3d"/>
    <circle cx="120" cy="132" r="41" fill="#030304"/>
    <circle cx="120" cy="132" r="38.5" fill="none" stroke="#c6ff3d" stroke-width="1.8"/>
    <circle cx="120" cy="132" r="34" fill="url(#alu)"/>
    <circle cx="120" cy="132" r="28.5" fill="#55555d"/>
    <circle cx="120" cy="132" r="27" fill="url(#well)"/>
    <circle cx="120" cy="132" r="27" fill="url(#mesh)"/>
    <circle cx="120" cy="132" r="27" fill="none" stroke="#000" stroke-opacity="0.6" stroke-width="1.6"/>
    <path d="M93 116A31.5 31.5 0 0 1 127 101.3" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6" stroke-linecap="round"/>
    <g fill="#000">${holes}</g>
  </g>

  <!-- metin -->
  <text x="74" y="104" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" fill="#fff">PawSense</text>
  <text font-family="Segoe UI, Arial, sans-serif" font-size="74" font-weight="800" fill="#fff" letter-spacing="-2.5">
    <tspan x="72" y="296">Kapı açık kalsın,</tspan>
    <tspan x="72" y="382">patiler dışarıda.</tspan>
  </text>
  <text x="74" y="456" font-family="Segoe UI, Arial, sans-serif" font-size="29" fill="#a1a1aa">Yakında. Bekleme listesi açık.</text>
  <rect x="74" y="500" width="64" height="6" rx="3" fill="#c6ff3d"/>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('public/og.png yazıldı');

// Telefonun ana ekranına eklendiğinde görünen simge (180x180).
// favicon.svg ile aynı pati; köşeleri iOS kendisi yuvarlar, bu yüzden zemin tam kare.
const touchIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#0b0b0c"/>
  <g fill="#c6ff3d" transform="translate(16 16) scale(0.82) translate(-16 -15)">
    <ellipse cx="16" cy="20" rx="6.5" ry="5.5"/>
    <circle cx="7.5" cy="13.5" r="2.8"/>
    <circle cx="12.8" cy="8.5" r="3"/>
    <circle cx="19.2" cy="8.5" r="3"/>
    <circle cx="24.5" cy="13.5" r="2.8"/>
  </g>
</svg>`;

await sharp(Buffer.from(touchIcon), { density: 400 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('public/apple-touch-icon.png yazıldı');
