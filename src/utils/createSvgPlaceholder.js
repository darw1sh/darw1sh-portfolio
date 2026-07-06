export default function createSvgPlaceholder(title, accentA, accentB) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" role="img" aria-label="${title}">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${accentA}" />
          <stop offset="100%" stop-color="${accentB}" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="720" rx="40" fill="url(#bg)" />
      <circle cx="960" cy="170" r="230" fill="url(#glow)" />
      <circle cx="240" cy="560" r="180" fill="#ffffff" fill-opacity="0.12" />
      <rect x="84" y="92" width="320" height="52" rx="18" fill="#ffffff" fill-opacity="0.16" />
      <rect x="84" y="168" width="520" height="24" rx="12" fill="#ffffff" fill-opacity="0.22" />
      <rect x="84" y="208" width="420" height="24" rx="12" fill="#ffffff" fill-opacity="0.22" />
      <rect x="84" y="250" width="560" height="240" rx="28" fill="#09111f" fill-opacity="0.35" />
      <rect x="692" y="150" width="424" height="340" rx="28" fill="#ffffff" fill-opacity="0.12" />
      <text x="100" y="126" fill="#ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="700">${title}</text>
      <text x="720" y="220" fill="#ffffff" font-family="Arial, sans-serif" font-size="28" font-weight="700">UI / UX Preview</text>
      <text x="720" y="262" fill="#ffffff" font-family="Arial, sans-serif" font-size="18" opacity="0.9">Modern interface with clean hierarchy</text>
      <text x="720" y="302" fill="#ffffff" font-family="Arial, sans-serif" font-size="18" opacity="0.9">Responsive layout and premium motion</text>
      <text x="720" y="342" fill="#ffffff" font-family="Arial, sans-serif" font-size="18" opacity="0.9">Glassmorphism surfaces and gradients</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}