import React, { useMemo, useState } from "react";

/**
 * AnniversaryPage
 * 5-year anniversary: Erick & Zariah
 * Single file. Styles are scoped with the "ann-" prefix.
 * Change the two colors below to match your site.
 */

const ACCENT = "#d6246e"; // the one color used for the "5" and the diagonal line
const INK = "#f5f3f8"; // text color
const BG = "#0e0e16";

const MENU = [
  {
    title: "Drinks",
    items: [
      { name: "Juice", note: "Fresh and chilled" },
      { name: "Coca-Cola soda", note: "Ice cold" },
    ],
  },
  {
    title: "Food",
    items: [
      { name: "Chicken soup", note: "Hot and light" },
      { name: "Fried chicken and fries", note: "Crispy, golden" },
      { name: "Kachumbari", note: "Tomato, onion, coriander" },
    ],
  },
  {
    title: "Dessert",
    items: [
      { name: "One sweet song", note: "Picked just for you" },
      { name: "A dance", note: "Slow, close, no rush" },
      { name: "A kiss", note: "The sweetest part of the menu" },
    ],
  },
];

// Deterministic pseudo-random so tiles don't change on re-render
const seeded = (i) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

function FiveMark() {
  const tiles = useMemo(() => {
    const out = [];
    const size = 22;
    const gap = 3;
    let n = 0;
    for (let y = 0; y < 380; y += size + gap) {
      for (let x = 0; x < 340; x += size + gap) {
        out.push({ x, y, size, o: 0.62 + seeded(n++) * 0.38 });
      }
    }
    return out;
  }, []);

  return (
    <svg
      className="ann-five"
      viewBox="0 0 340 380"
      role="img"
      aria-label="5 years"
    >
      <defs>
        {/* Shape of the "5" */}
        <mask id="ann-five-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="380">
          <g clipPath="url(#ann-above-line)">
          <rect x="40" y="20" width="200" height="58" fill="#fff" />
          <rect x="40" y="20" width="66" height="172" fill="#fff" />
          <path
            d="M94.85 189.85 A78 78 0 1 1 94.85 300.15"
            fill="none"
            stroke="#fff"
            strokeWidth="58"
          />
          </g>
        </mask>
        {/* Only the area above the diagonal line stays visible */}
        <clipPath id="ann-above-line">
          <polygon points="0,446.5 340,84.6 340,-10 0,-10" />
        </clipPath>
      </defs>

      {/* Tile collage, one color, varied opacity */}
      <g mask="url(#ann-five-mask)" className="ann-tiles">
        {tiles.map((t, i) => (
          <rect
            key={i}
            x={t.x}
            y={t.y}
            width={t.size}
            height={t.size}
            rx="2"
            fill={ACCENT}
            opacity={t.o}
          />
        ))}
      </g>

      {/* Center of the bowl */}
      <circle cx="150" cy="245" r="48" fill={BG} />
      <text
        x="150"
        y="240"
        textAnchor="middle"
        className="ann-initials"
        fill={ACCENT}
      >
        E &amp; Z
      </text>
      <path
        d="M150 266 c-9 -7 -16 -12 -16 -19 a8 8 0 0 1 16 -3 a8 8 0 0 1 16 3 c0 7 -7 12 -16 19z"
        fill={ACCENT}
        transform="translate(0 -2) scale(1)"
        className="ann-heart"
      />

      {/* Diagonal accent line */}
      <line
        x1="318"
        y1="108"
        x2="70"
        y2="372"
        stroke={ACCENT}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AnniversaryPage() {
  const [open, setOpen] = useState(false);

  return (
    <section className="ann-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

        .ann-root {
          --ann-accent: ${ACCENT};
          --ann-ink: ${INK};
          --ann-bg: ${BG};
          font-family: 'Poppins', system-ui, sans-serif;
          background: var(--ann-bg);
          color: var(--ann-ink);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 28px;
          padding: 48px 20px 64px;
          box-sizing: border-box;
        }

        .ann-welcome { text-align: center; max-width: 460px; }
        .ann-welcome-title {
          margin: 0;
          font-size: clamp(1.6rem, 5vw, 2.4rem);
          font-weight: 600;
          letter-spacing: 0.08em;
        }
        .ann-welcome-sub {
          margin: 8px 0 0;
          font-size: clamp(.85rem, 2.4vw, 1rem);
          line-height: 1.6;
          color: var(--ann-accent);
        }

        .ann-hero {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          max-width: 860px;
        }
        .ann-five { width: min(52vw, 380px); height: auto; flex: none; overflow: visible; }
        .ann-initials { font: 700 20px 'Poppins', sans-serif; letter-spacing: 1px; }

        .ann-text { display: flex; flex-direction: column; }
        .ann-years {
          font-size: clamp(2rem, 8vw, 4.2rem);
          font-weight: 600;
          letter-spacing: 0.14em;
          line-height: 1;
          margin: 0;
        }
        .ann-anniv {
          font-size: clamp(0.8rem, 2.6vw, 1.45rem);
          font-weight: 500;
          letter-spacing: 0.3em;
          margin: 10px 0 0;
        }
        .ann-names {
          margin: 18px 0 0;
          font-size: clamp(0.85rem, 2.2vw, 1.05rem);
          font-weight: 400;
          color: var(--ann-accent);
        }

        .ann-btn {
          font: 600 1rem 'Poppins', sans-serif;
          letter-spacing: 0.06em;
          color: #fff;
          background: var(--ann-accent);
          border: 2px solid var(--ann-accent);
          border-radius: 999px;
          padding: 12px 40px;
          cursor: pointer;
          transition: background .35s ease, color .35s ease, transform .2s ease;
        }
        .ann-btn:hover { transform: translateY(-2px); }
        .ann-btn:active { transform: translateY(0); }
        .ann-btn:focus-visible { outline: 3px solid var(--ann-ink); outline-offset: 3px; }
        .ann-btn[aria-expanded="true"] { background: transparent; color: var(--ann-accent); }

        /* Smooth open/close: animate grid row from 0fr to 1fr */
        .ann-panel {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          width: 100%;
          max-width: 520px;
          transition: grid-template-rows .6s cubic-bezier(.4, 0, .2, 1), opacity .45s ease;
        }
        .ann-panel.is-open { grid-template-rows: 1fr; opacity: 1; }
        .ann-panel-inner { overflow: hidden; min-height: 0; }

        .ann-card {
          margin-top: 4px;
          border: 1.5px solid var(--ann-accent);
          border-radius: 16px;
          padding: 8px 26px 22px;
          background: var(--ann-bg);
        }
        .ann-note {
          margin: 18px 0 0;
          text-align: center;
          font-size: .85rem;
          font-style: italic;
          line-height: 1.6;
          color: var(--ann-accent);
          opacity: 0;
          transform: translateY(8px);
          transition: opacity .5s ease, transform .5s ease;
        }
        .ann-panel.is-open .ann-note {
          opacity: 1;
          transform: none;
          transition-delay: .2s;
        }
        .ann-section-title {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--ann-accent);
          margin: 20px 0 6px;
          padding-bottom: 8px;
          border-bottom: 2px solid var(--ann-accent);
        }
        .ann-list { list-style: none; margin: 0; padding: 0; }
        .ann-item {
          display: flex;
          flex-direction: column;
          padding: 10px 0;
          border-bottom: 1px dashed rgba(255, 255, 255, .16);
          opacity: 0;
          transform: translateY(8px);
          transition: opacity .4s ease, transform .4s ease;
        }
        .ann-item:last-child { border-bottom: none; }
        .ann-panel.is-open .ann-item {
          opacity: 1;
          transform: none;
          transition-delay: calc(var(--i) * 70ms + 220ms);
        }
        .ann-item-name { font-weight: 500; }
        .ann-item-note { font-size: .85rem; opacity: .65; }

        @media (max-width: 560px) {
          .ann-hero { flex-direction: column; text-align: center; }
          .ann-five { width: min(78vw, 320px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ann-panel, .ann-item, .ann-btn { transition: none; }
        }
      `}</style>

      <div className="ann-welcome">
        <p className="ann-welcome-title">Welcome</p>
        <p className="ann-welcome-sub">
          Today we celebrate five years of love, laughter and being together.
        </p>
      </div>

      <div className="ann-hero">
        <FiveMark />
        <div className="ann-text">
          <h1 className="ann-years">YEARS</h1>
          <p className="ann-anniv">ANNIVERSARY</p>
          <p className="ann-names">Erick &amp; Zariah</p>
        </div>
      </div>

      <button
        type="button"
        className="ann-btn"
        aria-expanded={open}
        aria-controls="ann-menu"
        onClick={() => setOpen((v) => !v)}
      >
        Menu
      </button>

      <div id="ann-menu" className={`ann-panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="ann-panel-inner">
          <div className="ann-card">
            <p className="ann-note">
              Your server today is Erick.
              <br />
              Sit back, enjoy your day, and know every bite is served with love. ♥
            </p>
            {MENU.map((section, s) => {
              const offset = MENU.slice(0, s).reduce((n, x) => n + x.items.length, 0);
              return (
                <div key={section.title}>
                  <h2 className="ann-section-title">{section.title}</h2>
                  <ul className="ann-list">
                    {section.items.map((item, i) => (
                      <li key={item.name} className="ann-item" style={{ "--i": offset + i }}>
                        <span className="ann-item-name">{item.name}</span>
                        <span className="ann-item-note">{item.note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}