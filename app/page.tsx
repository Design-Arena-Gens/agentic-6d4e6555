import './globals.css';

export default function Page() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div style={{ width: 'min(920px, 95vw)', aspectRatio: '16 / 9', background: '#f0f4f8', borderRadius: 16, boxShadow: '0 10px 30px rgba(0,0,0,0.08)', position: 'relative', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 1600 900" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title desc">
          <title id="title">??? ???? ???? ???????? ?? ????</title>
          <desc id="desc">???? ?????? ????: ??? ???? ???? ??? ????? ?? ???? ?????? ???? ??? ?????? ????? ????? ???????? ?????????.</desc>

          {/* ???????: ???? ????? ?????? */}
          <defs>
            <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f9fafb" />
              <stop offset="100%" stopColor="#e5e7eb" />
            </linearGradient>
            <linearGradient id="floorGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ede9fe" />
              <stop offset="100%" stopColor="#ddd6fe" />
            </linearGradient>
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000" floodOpacity="0.15" />
            </filter>
            <clipPath id="roomFrame">
              <rect x="0" y="0" width="1600" height="900" rx="32" ry="32" />
            </clipPath>
            <linearGradient id="chocoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5a2d19" />
              <stop offset="100%" stopColor="#3b1d10" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fed7aa" />
              <stop offset="100%" stopColor="#fdba74" />
            </linearGradient>
            <linearGradient id="shirtGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
            <linearGradient id="pantGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a7f3d0" />
              <stop offset="100%" stopColor="#6ee7b7" />
            </linearGradient>
          </defs>

          <g clipPath="url(#roomFrame)">
            {/* ?????? */}
            <rect x="0" y="0" width="1600" height="560" fill="url(#wallGrad)" />
            {/* ???? ???? */}
            <g filter="url(#softShadow)">
              <rect x="1150" y="110" width="280" height="180" rx="16" fill="#fff" stroke="#e5e7eb" />
              <circle cx="1290" cy="200" r="70" fill="#fde68a" />
              <circle cx="1290" cy="200" r="38" fill="#f59e0b" />
            </g>
            {/* ????? */}
            <g filter="url(#softShadow)">
              <rect x="160" y="120" width="300" height="220" rx="20" fill="#fff" stroke="#e5e7eb" />
              <rect x="175" y="135" width="270" height="190" rx="14" fill="#bfdbfe" />
              <line x1="310" y1="135" x2="310" y2="325" stroke="#fff" strokeWidth="8" />
              <line x1="175" y1="230" x2="445" y2="230" stroke="#fff" strokeWidth="8" />
            </g>
            {/* ??????? */}
            <rect x="0" y="560" width="1600" height="340" fill="url(#floorGrad)" />
            {/* ???? */}
            <ellipse cx="800" cy="700" rx="420" ry="120" fill="#e0e7ff" />
            <ellipse cx="800" cy="710" rx="420" ry="120" fill="#c7d2fe" opacity="0.6" />

            {/* ????? */}
            <g transform="translate(650, 420)">
              {/* ?? ????? */}
              <ellipse cx="150" cy="330" rx="180" ry="35" fill="#000" opacity="0.15" />

              {/* ????? */}
              <g filter="url(#softShadow)">
                {/* ??? */}
                <circle cx="150" cy="100" r="70" fill="url(#skinGrad)" />
                {/* ??? */}
                <path d="M95,90 C110,40 190,40 205,90 C185,70 170,75 150,90 C130,75 115,70 95,90 Z" fill="#2f2f2f" />

                {/* ????? */}
                <circle cx="130" cy="105" r="6" fill="#1f2937" />
                <circle cx="170" cy="105" r="6" fill="#1f2937" />

                {/* ?? ?? ?????? */}
                <path d="M130,130 Q150,145 170,130 Q150,155 130,130 Z" fill="url(#chocoGrad)" />

                {/* ??? ?????? ??? ????? */}
                <circle cx="118" cy="120" r="5" fill="url(#chocoGrad)" />
                <circle cx="182" cy="126" r="4" fill="url(#chocoGrad)" />
                <circle cx="145" cy="142" r="6" fill="url(#chocoGrad)" />

                {/* ???? */}
                <path d="M90,180 Q150,150 210,180 L230,290 Q150,320 70,290 Z" fill="url(#shirtGrad)" />

                {/* ???? */}
                <ellipse cx="80" cy="220" rx="24" ry="18" fill="url(#skinGrad)" />
                <ellipse cx="220" cy="220" rx="24" ry="18" fill="url(#skinGrad)" />

                {/* ??? ?????? ?? ???? ?????? */}
                <g transform="translate(205, 205) rotate(-12)">
                  <rect x="0" y="0" width="42" height="60" rx="6" fill="url(#chocoGrad)" stroke="#2b1108" />
                  <line x1="6" y1="15" x2="36" y2="15" stroke="#2b1108" strokeWidth="2" />
                  <line x1="6" y1="30" x2="36" y2="30" stroke="#2b1108" strokeWidth="2" />
                  <line x1="6" y1="45" x2="36" y2="45" stroke="#2b1108" strokeWidth="2" />
                </g>

                {/* ??? ?????? ??? ?????? ??????? */}
                <circle cx="220" cy="232" r="5" fill="url(#chocoGrad)" />
                <circle cx="85" cy="230" r="4" fill="url(#chocoGrad)" />
                <circle cx="120" cy="210" r="6" fill="url(#chocoGrad)" />
                <circle cx="170" cy="240" r="7" fill="url(#chocoGrad)" />

                {/* ????? */}
                <path d="M90,280 L210,280 L230,350 Q150,370 70,350 Z" fill="url(#pantGrad)" />

                {/* ????? */}
                <ellipse cx="110" cy="360" rx="36" ry="16" fill="#64748b" />
                <ellipse cx="190" cy="360" rx="36" ry="16" fill="#64748b" />
              </g>
            </g>

            {/* ????? ?????? ??? ????? */}
            <path d="M620,760 C660,740 720,745 740,760 C720,780 660,780 620,760 Z" fill="url(#chocoGrad)" opacity="0.8" />
            <path d="M840,780 C870,760 930,765 950,780 C930,800 870,800 840,780 Z" fill="url(#chocoGrad)" opacity="0.7" />
            <circle cx="780" cy="760" r="8" fill="url(#chocoGrad)" />
            <circle cx="960" cy="790" r="6" fill="url(#chocoGrad)" />
          </g>
        </svg>
      </div>
    </main>
  );
}
