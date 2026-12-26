import React, { useId, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { experienceData, certificatesData } from '../data/portfolioData';
import StationWrapper from '../components/StationWrapper';

const BARCODE_PATTERN = [
  3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2
];

// Subtle organic worn cardboard silhouette (softened corners + slight uneven edge wear)
const WORN_TICKET_CLIP =
  'polygon(0.7% 2.6%, 2.4% 0.5%, 19% 0.15%, 44% 0.45%, 71.2% 0.15%, 97.6% 0.7%, 99.6% 3.4%, 99.85% 42%, 99.5% 76%, 99.75% 96.4%, 97.4% 99.4%, 71.2% 99.7%, 41% 99.4%, 14% 99.8%, 2.2% 99.3%, 0.4% 96.6%, 0.15% 64%, 0.45% 28%)';

const INK_BLEED_STYLE = {
  textShadow: '0 0 0.55px rgba(28, 22, 18, 0.48), 0.25px 0.35px 0 rgba(28, 22, 18, 0.2)'
};

const TYPEWRITER_FONT = {
  fontFamily: "'Courier New', Courier, ui-monospace, monospace"
};

function VintageBarcode() {
  let cursorX = 0;
  const bars = BARCODE_PATTERN.map((unit, idx) => {
    const isInk = idx % 2 === 0;
    const width = unit * 2;
    const el = isInk ? (
      <rect
        key={idx}
        x={cursorX}
        y="0"
        width={width}
        height="30"
        fill="#1F1813"
        opacity="0.92"
      />
    ) : null;
    cursorX += width;
    return el;
  });

  return (
    <svg
      viewBox={`0 0 ${cursorX} 30`}
      className="w-[126px] h-[28px] block shrink-0"
      aria-label="Printed ticket barcode"
    >
      {bars}
    </svg>
  );
}

function CompletedRubberStamp({ uid }) {
  return (
    <div
      className="relative inline-block select-none pointer-events-none"
      style={{ transform: 'rotate(-14deg)' }}
      aria-label="Completed rubber stamp"
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <mask id={`${uid}-stamp-ink-wear`} maskContentUnits="objectBoundingBox">
            <rect width="1" height="1" fill="white" />
            <circle cx="0.16" cy="0.22" r="0.06" fill="#444" />
            <circle cx="0.34" cy="0.78" r="0.07" fill="#555" />
            <circle cx="0.62" cy="0.18" r="0.055" fill="#444" />
            <circle cx="0.82" cy="0.64" r="0.065" fill="#333" />
            <rect x="0.08" y="0.48" width="0.11" height="0.06" fill="#666" />
            <rect x="0.72" y="0.26" width="0.09" height="0.07" fill="#555" />
          </mask>
        </defs>
      </svg>

      <div
        className="relative px-3 py-1 border-[2.5px] border-[#8B1A26] rounded-[4px] text-[#8B1A26]"
        style={{
          opacity: 0.72,
          mask: `url(#${uid}-stamp-ink-wear)`,
          WebkitMask: `url(#${uid}-stamp-ink-wear)`
        }}
      >
        <div className="border border-[#8B1A26]/75 px-2.5 py-0.5 text-center bg-[#9B1D2A]/[0.04]">
          <span
            className="block text-[16px] font-black tracking-[0.15em] uppercase leading-tight"
            style={{
              ...TYPEWRITER_FONT,
              textShadow: '0 0 0.7px rgba(139, 26, 38, 0.55)'
            }}
          >
            COMPLETED
          </span>
          <span
            className="block text-[14px] font-bold tracking-widest uppercase leading-tight mt-0.5"
            style={{
              ...TYPEWRITER_FONT,
              textShadow: '0 0 0.5px rgba(139, 26, 38, 0.45)'
            }}
          >
            SEPT 2025
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection({ onSelectCertificate }) {
  const prefersReducedMotion = useReducedMotion();
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');
  const deskRef = useRef(null);

  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const exp = experienceData[0] || {};
  const project = exp.project || {
    name: 'Loop of Legends',
    description:
      'A web-based RPG gaming project developed during the 12-week Web Development Training Internship at CSISM Technologies.'
  };
  const certificate = exp.certificate || {
    title: 'Web Development Internship Certificate',
    issuer: 'CSISM Technologies',
    referenceNumber: 'Ref: Int/100/2025',
    date: '1st September 2025',
    pdfUrl: '/certificates/csism-internship-certificate.pdf'
  };
  const internshipCertObj = certificatesData.find((c) => c.id === 'internship-certificate');

  const serialNumber = String(certificate.referenceNumber || 'INT/100/2025')
    .replace(/^Ref:\s*/i, '')
    .toUpperCase();

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !deskRef.current) return;
    const rect = deskRef.current.getBoundingClientRect();
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    setHoverTilt({
      rx: Number((-ny * 7).toFixed(2)),
      ry: Number((nx * 9).toFixed(2))
    });
  };

  const handleMouseEnter = () => {
    if (!prefersReducedMotion) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setHoverTilt({ rx: 0, ry: 0 });
  };

  const ticketTransform = prefersReducedMotion
    ? 'rotate(-2deg)'
    : `rotate(-2deg) rotateX(${hoverTilt.rx}deg) rotateY(${hoverTilt.ry}deg)`;

  return (
    <StationWrapper
      id="experience"
      stationLabel="Station 05 · First Job"
      title="First Job"
      guardianLine="Explore my web development internship at CSISM Technologies."
      className="!py-8 sm:!py-10"
    >
      <div className="max-w-5xl mx-auto">
        {/* Physical Vintage Ticket Sitting Directly on Page Background */}
        <div
          ref={deskRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative py-3 sm:py-5"
          style={{ perspective: '1150px' }}
        >
          {/* Tilted Physical Vintage Indian Railways Cardboard Ticket */}
          <div
            className="relative mx-auto max-w-[880px]"
            style={{
              transform: ticketTransform,
              transformStyle: 'preserve-3d',
              filter: 'drop-shadow(0 16px 26px rgba(20, 14, 10, 0.28)) drop-shadow(0 4px 10px rgba(20, 14, 10, 0.16))',
              transition: isHovered
                ? 'transform 90ms ease-out'
                : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {/* Cardboard Thickness Ply Backing (4px bottom & right physical edge + punched hole reveal) */}
            <div
              aria-hidden="true"
              className="vintage-ticket-mask pointer-events-none absolute inset-0 translate-x-[4px] translate-y-[5px]"
              style={{
                background: 'linear-gradient(135deg, #A38A61 0%, #866E49 55%, #6B5637 100%)',
                clipPath: WORN_TICKET_CLIP,
                boxShadow: '0 20px 36px -8px rgba(0,0,0,0.72), 0 8px 16px -4px rgba(0,0,0,0.48)'
              }}
            />

            {/* Main Warm Buff Cardboard Ticket Sheet (#D9C49A) */}
            <div
              className="vintage-ticket-mask relative text-[#1F1813] shadow-[0_14px_28px_-6px_rgba(0,0,0,0.65)]"
              style={{
                backgroundColor: '#D9C49A',
                backgroundImage:
                  'radial-gradient(circle at 14% 18%, rgba(255,246,224,0.22) 0%, transparent 48%), radial-gradient(circle at 86% 88%, rgba(128,101,62,0.24) 0%, transparent 52%)',
                clipPath: WORN_TICKET_CLIP
              }}
            >
              {/* Visible Cellulose Fibre Grain (SVG Noise) */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.22] mix-blend-multiply"
              >
                <filter id={`${uid}-paper-fibre`}>
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.78"
                    numOctaves="3"
                    seed="12"
                    stitchTiles="stitch"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0.32 0 0 0 0.45  0.28 0 0 0 0.36  0.20 0 0 0 0.22  0 0 0 0.55 0"
                  />
                </filter>
                <rect width="100%" height="100%" filter={`url(#${uid}-paper-fibre)`} />
              </svg>

              {/* Soft Edge Crease & Aging Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  boxShadow:
                    'inset 0 0 22px rgba(108, 82, 46, 0.28), inset 0 1px 0 rgba(255, 248, 228, 0.45)'
                }}
              />

              {/* Subtle Inner Rim Around Real Punched Hole (top-left at 26px, 26px) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[17px] left-[17px] w-[18px] h-[18px] rounded-full border border-[#8E744B]/80"
                style={{ boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.45)' }}
              />

              {/* Desktop Vertical Perforated Tear Line at 72% */}
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute top-[10px] bottom-[10px] left-[72%] -translate-x-1/2 w-[3px]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(22,19,24,0.72) 1.3px, transparent 1.6px)',
                  backgroundSize: '3px 9px',
                  backgroundRepeat: 'repeat-y'
                }}
              />

              {/* Printed Ticket Grid: 72% Main Body / 28% Counterfoil Stub */}
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12">
                {/* LEFT / MAIN PRINTED RECORD (72% -> 8.6 cols emulated via explicit md layout) */}
                <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-[72%_28%]">
                  {/* MAIN BODY */}
                  <div className="px-5 sm:px-6 py-4 md:pr-7 space-y-2.5">
                    {/* Top Printed Serial & Route Header (clear of punched hole) */}
                    <div className="pl-7 flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#2B221B]/45">
                      <span
                        className="text-[14px] font-bold tracking-wider uppercase text-[#2A2018]"
                        style={{ ...TYPEWRITER_FONT, ...INK_BLEED_STYLE }}
                      >
                        S.NO. {serialNumber}
                      </span>

                      <span
                        className="text-[15px] sm:text-[16px] font-bold tracking-widest uppercase text-[#1D1611] px-2 py-0.5 border border-[#2B221B]/55 bg-[#CFBA90]/45"
                        style={{ ...TYPEWRITER_FONT, ...INK_BLEED_STYLE }}
                      >
                        FIRST JOB → CSISM
                      </span>
                    </div>

                    {/* Printed Passenger / Role Block */}
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <div>
                        <span
                          className="block text-[14px] font-bold uppercase tracking-wider text-[#4B3D30]"
                          style={TYPEWRITER_FONT}
                        >
                          ROLE &amp; STATION
                        </span>
                        <h3
                          className="text-[19px] sm:text-[22px] font-extrabold tracking-tight text-[#1A130E] leading-snug"
                          style={INK_BLEED_STYLE}
                        >
                          {exp.role} — {exp.company}
                        </h3>
                      </div>

                      <div className="text-[14px] font-bold text-[#2D221A]" style={TYPEWRITER_FONT}>
                        {exp.duration}
                      </div>
                    </div>

                    {/* Printed Route Subline */}
                    <div
                      className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[14px] font-bold text-[#3B2F24] py-1.5 border-y border-dashed border-[#2B221B]/35"
                      style={TYPEWRITER_FONT}
                    >
                      <span>CLASS: {exp.type}</span>
                      <span>STATION: {exp.location}</span>
                    </div>

                    {/* Printed Training & Work Log (all facts visible without clicking, >=14px) */}
                    <div>
                      <span
                        className="block text-[14px] font-bold uppercase tracking-wider text-[#4B3D30] mb-1"
                        style={TYPEWRITER_FONT}
                      >
                        TRAINING &amp; WORK LOG
                      </span>
                      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-5 gap-y-1">
                        {(exp.learningPoints || []).map((point, idx) => (
                          <li
                            key={idx}
                            className="text-[14px] leading-snug font-medium text-[#221A14] flex items-start gap-2"
                            style={INK_BLEED_STYLE}
                          >
                            <span
                              className="font-bold text-[#4A3A2B] shrink-0"
                              style={TYPEWRITER_FONT}
                            >
                              •
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* MOBILE HORIZONTAL PERFORATED DIVIDER */}
                  <div
                    aria-hidden="true"
                    className="md:hidden h-[3px] mx-4 my-1"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle, rgba(22,19,24,0.72) 1.3px, transparent 1.6px)',
                      backgroundSize: '9px 3px',
                      backgroundRepeat: 'repeat-x'
                    }}
                  />

                  {/* RIGHT COUNTERFOIL / STUB */}
                  <div className="px-5 py-3.5 md:px-5 md:py-4 md:pl-7 flex flex-col justify-between gap-2.5">
                    <div className="space-y-2.5">
                      <div>
                        <span
                          className="block text-[14px] font-bold uppercase tracking-wider text-[#4B3D30]"
                          style={TYPEWRITER_FONT}
                        >
                          ISSUED RECORD
                        </span>
                        <span
                          className="block text-[14px] font-bold text-[#1D1611] mb-2"
                          style={{ ...TYPEWRITER_FONT, ...INK_BLEED_STYLE }}
                        >
                          {certificate.date}
                        </span>
                        <VintageBarcode />
                      </div>

                      <div className="pt-2 border-t border-dashed border-[#2B221B]/35 space-y-1">
                        <span
                          className="block text-[14px] font-bold uppercase tracking-wider text-[#4B3D30]"
                          style={TYPEWRITER_FONT}
                        >
                          PROJECT BUILT
                        </span>
                        <div
                          className="text-[16px] font-extrabold text-[#1A130E]"
                          style={INK_BLEED_STYLE}
                        >
                          {project.name}
                        </div>
                        <div
                          className="text-[14px] font-medium text-[#2E231B]"
                          style={TYPEWRITER_FONT}
                        >
                          {(exp.technologies || ['HTML', 'CSS', 'JavaScript', 'SQL', 'PHP']).join(
                            ' · '
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Faded Unevenly Inked Crimson Rubber Stamp */}
                    <div className="pt-1 pb-1 flex justify-start md:justify-center">
                      <CompletedRubberStamp uid={uid} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Simple Flat Action Buttons Below the Ticket */}
        <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
          {internshipCertObj && onSelectCertificate && (
            <button
              type="button"
              onClick={() => onSelectCertificate(internshipCertObj)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C92336] dark:bg-[#D72638] text-white text-[14px] font-bold hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Award className="w-4 h-4 shrink-0" />
              <span>View Certificate</span>
            </button>
          )}

          <a
            href={certificate.pdfUrl || '/certificates/csism-internship-certificate.pdf'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-[14px] font-bold bg-white dark:bg-[#1E1E24] border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#F8F8F8] hover:border-[#C92336] dark:hover:border-[#D72638]"
          >
            <ExternalLink className="w-4 h-4 text-[#C92336] dark:text-[#D72638] shrink-0" />
            <span>PDF</span>
          </a>
        </div>
      </div>
    </StationWrapper>
  );
}
