import React, { useState, useEffect, useRef, useId } from 'react';
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Mail,
  Send,
  Github,
  Linkedin,
  Download,
  CheckCircle,
  AlertCircle,
  Copy,
  FileText,
  Sparkles,
  X,
  ArrowUpRight,
  Feather
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { personalProfile } from '../data/portfolioData';
import StationWrapper from '../components/StationWrapper';

const EMAILJS_SERVICE_ID = 'service_m95rbq4';
const EMAILJS_TEMPLATE_ID = 'template_ye8xqo5';
const EMAILJS_PUBLIC_KEY = 'jA_udNERdk08prqT4';

const CONTACT_COOLDOWN_KEY = 'contactLastSent';
const MIN_FILL_TIME_MS = 3000;
const COOLDOWN_MS = 60000;
const FIELD_LIMITS = {
  name: 80,
  email: 120,
  subject: 150,
  message: 1000
};
const MAX_MESSAGE_LINKS = 2;
const LINK_PATTERN = /(?:https?:\/\/|www\.)/gi;

const WAX_FRACTURE_PATH = 'M 63 5 L 57 25 L 65 41 L 54 60 L 64 78 L 56 97 L 61 115';
const WAX_SHARDS = [
  { id: 'ws1', x: -18, y: -14, rot: -32, size: 5 },
  { id: 'ws2', x: 19, y: -10, rot: 28, size: 4.5 },
  { id: 'ws3', x: -14, y: 18, rot: -45, size: 4 },
  { id: 'ws4', x: 16, y: 16, rot: 38, size: 5.5 }
];

function GuardianWaxSeal({
  uid,
  isCracking,
  isHovered,
  prefersReducedMotion,
  onOpen,
  onHoverStart,
  onHoverEnd
}) {
  const crackFractureClipLeft = `${uid}-seal-half-l`;
  const crackFractureClipRight = `${uid}-seal-half-r`;
  const waxGradId = `${uid}-wax-body`;
  const waxRimGradId = `${uid}-wax-rim`;
  const waxWellGradId = `${uid}-wax-well`;
  const waxReliefGradId = `${uid}-wax-relief`;
  const waxNoiseId = `${uid}-wax-grain`;

  const sealGraphic = (
    <>
      {/* Irregular molten wax silhouette */}
      <path
        d="M 60 8 C 72 7, 84 12, 92 20 C 102 27, 111 39, 110 53 C 113 66, 108 81, 99 90 C 92 101, 79 111, 65 111 C 51 113, 37 109, 27 100 C 16 94, 9 80, 10 66 C 7 52, 11 37, 20 27 C 27 15, 42 8, 60 8 Z"
        fill={`url(#${waxGradId})`}
        stroke="rgba(48, 5, 11, 0.72)"
        strokeWidth="1.2"
      />
      {/* Molten wax subtle surface texture */}
      <path
        d="M 60 8 C 72 7, 84 12, 92 20 C 102 27, 111 39, 110 53 C 113 66, 108 81, 99 90 C 92 101, 79 111, 65 111 C 51 113, 37 109, 27 100 C 16 94, 9 80, 10 66 C 7 52, 11 37, 20 27 C 27 15, 42 8, 60 8 Z"
        fill="rgba(255,255,255,0.06)"
        filter={`url(#${waxNoiseId})`}
      />
      {/* Raised circular outer wax rim / lip */}
      <circle
        cx="60"
        cy="60"
        r="40"
        fill="none"
        stroke={`url(#${waxRimGradId})`}
        strokeWidth="6.5"
      />
      {/* Soft top-left specular gleam on wax rim */}
      <path
        d="M 28 38 A 39 39 0 0 1 78 24"
        fill="none"
        stroke="rgba(255, 198, 205, 0.36)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Recessed inner stamp well */}
      <circle
        cx="60"
        cy="60"
        r="34"
        fill={`url(#${waxWellGradId})`}
        stroke="rgba(42, 4, 10, 0.65)"
        strokeWidth="1.4"
      />
      <circle
        cx="60"
        cy="60"
        r="30.5"
        fill="none"
        stroke="rgba(240, 128, 142, 0.22)"
        strokeWidth="0.9"
        strokeDasharray="2 2.4"
      />

      {/* 3D Embossed Guardian Bas-Relief */}
      <g>
        {/* Recessed shadow pass (up-left offset) */}
        <g transform="translate(-1.1, -1.1)" opacity="0.82" fill="#2A040A" stroke="#2A040A">
          <path d="M 49 41 L 51.5 31 L 56 36.5 L 60 26.5 L 64 36.5 L 68.5 31 L 71 41 Z" />
          <path d="M 46 47 C 46 41, 74 41, 74 47 C 76 54, 78 60, 74 63 C 70 57, 68 54, 66 54 L 66 57 C 66 61, 54 61, 54 57 L 54 54 C 52 54, 50 57, 46 63 C 42 60, 44 54, 46 47 Z" />
          <path d="M 52 59 L 68 59 L 73 79 C 68 83, 52 83, 47 79 Z" />
          <path d="M 51 61 C 44 62, 39 58, 35 53 L 33 56 C 37 62, 43 66, 51 66 Z" />
          <path d="M 69 61 C 76 62, 81 58, 85 53 L 87 56 C 83 62, 77 66, 69 66 Z" />
          <polygon points="34,47 36,50.5 34,54 32,50.5" />
          <polygon points="86,47 88,50.5 86,54 84,50.5" />
        </g>

        {/* Warm highlight pass (down-right offset catching top-left lamp) */}
        <g transform="translate(1.1, 1.3)" opacity="0.45" fill="#F27988">
          <path d="M 49 41 L 51.5 31 L 56 36.5 L 60 26.5 L 64 36.5 L 68.5 31 L 71 41 Z" />
          <circle cx="60" cy="48.5" r="6.2" />
          <path d="M 52 59 L 68 59 L 73 79 C 68 83, 52 83, 47 79 Z" />
          <path d="M 51 61 C 44 62, 39 58, 35 53 L 33 56 C 37 62, 43 66, 51 66 Z" />
          <path d="M 69 61 C 76 62, 81 58, 85 53 L 87 56 C 83 62, 77 66, 69 66 Z" />
        </g>

        {/* Main Embossed Guardian Satin Wax Relief */}
        <g fill={`url(#${waxReliefGradId})`}>
          {/* Spiked 3-point Crown */}
          <path d="M 49 41 L 51.5 31 L 56 36.5 L 60 26.5 L 64 36.5 L 68.5 31 L 71 41 Z" />
          {/* Flowing swept locks */}
          <path d="M 48 45 C 43 50, 41 57, 44 63 C 47 61, 49 58, 51 55 Z" />
          <path d="M 72 45 C 77 50, 79 57, 76 63 C 73 61, 71 58, 69 55 Z" />
          {/* Face & Neck */}
          <ellipse cx="60" cy="49.5" rx="6.2" ry="7.4" />
          {/* Mantle & Gown */}
          <path d="M 52.5 58.5 C 55 57, 65 57, 67.5 58.5 L 73.5 79.5 C 67 83.5, 53 83.5, 46.5 79.5 Z" />
          {/* Outstretched Sorceress Arms */}
          <path d="M 52 60.5 C 45 62, 39 58, 35 53 L 32.8 56.2 C 37.5 62.5, 43.5 66.5, 51.5 66 Z" />
          <path d="M 68 60.5 C 75 62, 81 58, 85 53 L 87.2 56.2 C 82.5 62.5, 76.5 66.5, 68.5 66 Z" />
          {/* Crown Jewel & Arcane Hand Diamonds */}
          <polygon points="60,33.5 61.8,36.5 60,39.5 58.2,36.5" fill="#F29EA8" />
          <polygon points="34,47 36,50.5 34,54 32,50.5" fill="#F29EA8" />
          <polygon points="86,47 88,50.5 86,54 84,50.5" fill="#F29EA8" />
        </g>

        {/* Crisp embossed girdle line on gown */}
        <path
          d="M 52.5 65.5 Q 60 67.5 67.5 65.5"
          fill="none"
          stroke="rgba(58, 7, 15, 0.55)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    </>
  );

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      aria-label="Break the Guardian wax seal to open the Enchanted Letter"
      className="group relative w-[86px] h-[86px] sm:w-[104px] sm:h-[104px] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF8F] rounded-full"
    >
      {/* Subtle warm wax contact rim under seal (hides immediately as seal cracks apart) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-1 rounded-full transition-all duration-200 ${
          isCracking
            ? 'opacity-0'
            : isHovered
            ? 'opacity-100 shadow-[0_12px_22px_rgba(0,0,0,0.75),0_0_22px_rgba(201,35,54,0.45)]'
            : 'opacity-100 shadow-[0_10px_18px_rgba(0,0,0,0.7)]'
        }`}
      />

      {/* Shared SVG Defs (zero-size hidden SVG) */}
      <svg className="absolute w-0 h-0 overflow-hidden" aria-hidden="true">
        <defs>
          <filter id={waxNoiseId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="11" result="n" />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0.95  0 0 0 0 0.65  0 0 0 0 0.7  0 0 0 0.16 0"
              result="coloredNoise"
            />
            <feComposite in="coloredNoise" in2="SourceAlpha" operator="in" />
          </filter>
          <radialGradient id={waxGradId} cx="36%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#CC2438" />
            <stop offset="48%" stopColor="#941222" />
            <stop offset="85%" stopColor="#650B16" />
            <stop offset="100%" stopColor="#42050D" />
          </radialGradient>
          <linearGradient id={waxRimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E04356" />
            <stop offset="45%" stopColor="#9B1526" />
            <stop offset="100%" stopColor="#4D0710" />
          </linearGradient>
          <radialGradient id={waxWellGradId} cx="62%" cy="66%" r="68%">
            <stop offset="0%" stopColor="#9E1627" />
            <stop offset="65%" stopColor="#770E1C" />
            <stop offset="100%" stopColor="#4C0710" />
          </radialGradient>
          <linearGradient id={waxReliefGradId} x1="20%" y1="15%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#E35969" />
            <stop offset="52%" stopColor="#B82133" />
            <stop offset="100%" stopColor="#7A0F1D" />
          </linearGradient>
          <clipPath id={crackFractureClipLeft}>
            <path d="M 0 0 L 63 5 L 57 25 L 65 41 L 54 60 L 64 78 L 56 97 L 61 115 L 61 120 L 0 120 Z" />
          </clipPath>
          <clipPath id={crackFractureClipRight}>
            <path d="M 63 5 L 120 0 L 120 120 L 61 120 L 61 115 L 56 97 L 64 78 L 54 60 L 65 41 L 57 25 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Left Wax Half — splits left on click */}
      <motion.svg
        viewBox="0 0 120 120"
        animate={
          isCracking && !prefersReducedMotion
            ? { x: -13, y: 3, rotate: -14, opacity: [1, 1, 0] }
            : { x: 0, y: 0, rotate: 0, opacity: 1 }
        }
        transition={
          isCracking && !prefersReducedMotion
            ? { duration: 0.42, ease: [0.22, 1, 0.36, 1], times: [0, 0.55, 1] }
            : { duration: 0.25 }
        }
        className="absolute inset-0 w-full h-full drop-shadow-[0_4px_7px_rgba(0,0,0,0.55)]"
      >
        <g clipPath={`url(#${crackFractureClipLeft})`}>{sealGraphic}</g>
      </motion.svg>

      {/* Right Wax Half — splits right on click */}
      <motion.svg
        viewBox="0 0 120 120"
        animate={
          isCracking && !prefersReducedMotion
            ? { x: 13, y: 4, rotate: 14, opacity: [1, 1, 0] }
            : { x: 0, y: 0, rotate: 0, opacity: 1 }
        }
        transition={
          isCracking && !prefersReducedMotion
            ? { duration: 0.42, ease: [0.22, 1, 0.36, 1], times: [0, 0.55, 1] }
            : { duration: 0.25 }
        }
        className="absolute inset-0 w-full h-full drop-shadow-[0_4px_7px_rgba(0,0,0,0.55)]"
      >
        <g clipPath={`url(#${crackFractureClipRight})`}>{sealGraphic}</g>
      </motion.svg>

      {/* Jagged Fracture Seam Line Flashing Briefly on Crack */}
      {isCracking && !prefersReducedMotion && (
        <motion.svg
          viewBox="0 0 120 120"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ opacity: [0, 1, 0], pathLength: [0.2, 1, 1] }}
          transition={{ duration: 0.34, times: [0, 0.4, 1], ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 w-full h-full z-20"
        >
          <path
            d={WAX_FRACTURE_PATH}
            fill="none"
            stroke="#1C0307"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={WAX_FRACTURE_PATH}
            fill="none"
            stroke="#F4D7A1"
            strokeOpacity="0.72"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      )}

      {/* Tiny wax crumbs popping on fracture */}
      {isCracking &&
        !prefersReducedMotion &&
        WAX_SHARDS.map((shard) => (
          <motion.span
            key={shard.id}
            aria-hidden="true"
            initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
            animate={{
              x: shard.x,
              y: shard.y,
              opacity: 0,
              scale: 0.45,
              rotate: shard.rot
            }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            style={{ width: shard.size, height: shard.size }}
            className="pointer-events-none absolute rounded-[1px] bg-[#9E1627] shadow-sm"
          />
        ))}
    </button>
  );
}

function PostageAndPostmark({ uid }) {
  const postmarkArcTop = `${uid}-pm-top`;
  const postmarkArcBottom = `${uid}-pm-bottom`;
  const stampPerfMask = `${uid}-stamp-perf`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {/* Perforated Vintage Postage Stamp (stays comfortably inside upper-right triangular flap boundary) */}
      <div
        className="absolute right-[20%] top-[3.5%] w-[12.2%] aspect-[5/6] -rotate-[3deg] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
      >
        <svg viewBox="0 0 80 96" className="w-full h-full">
          <defs>
            <mask id={stampPerfMask}>
              <rect x="0" y="0" width="80" height="96" fill="white" />
              {/* Perforated edge bites around top/bottom/left/right */}
              {[8, 20, 32, 44, 56, 68].map((px) => (
                <React.Fragment key={`tb-${px}`}>
                  <circle cx={px + 2} cy="0" r="3" fill="black" />
                  <circle cx={px + 2} cy="96" r="3" fill="black" />
                </React.Fragment>
              ))}
              {[8, 20, 32, 44, 56, 68, 80].map((py) => (
                <React.Fragment key={`lr-${py}`}>
                  <circle cx="0" cy={py + 4} r="3" fill="black" />
                  <circle cx="80" cy={py + 4} r="3" fill="black" />
                </React.Fragment>
              ))}
            </mask>
          </defs>
          <g mask={`url(#${stampPerfMask})`}>
            {/* Aged ivory stamp paper */}
            <rect x="0" y="0" width="80" height="96" fill="#EFE4CE" />
            <rect x="6" y="6" width="68" height="84" fill="#F6EEDD" stroke="#7E1C2A" strokeWidth="1.2" />
            <rect x="9" y="9" width="62" height="78" fill="none" stroke="#B68B52" strokeWidth="0.7" />
            {/* Miniature locomotive engraving in crimson ink */}
            <rect x="13" y="13" width="54" height="50" fill="#7E1C2A" fillOpacity="0.1" />
            <path
              d="M 18 52 L 62 52 M 22 48 L 54 48 L 54 34 L 40 34 L 36 39 L 22 39 Z M 43 34 L 43 26 L 49 26 L 49 34"
              fill="none"
              stroke="#7E1C2A"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="28" cy="52" r="4" fill="#EFE4CE" stroke="#7E1C2A" strokeWidth="1.6" />
            <circle cx="40" cy="52" r="4" fill="#EFE4CE" stroke="#7E1C2A" strokeWidth="1.6" />
            <circle cx="52" cy="52" r="4.5" fill="#EFE4CE" stroke="#7E1C2A" strokeWidth="1.6" />
            {/* Denomination & Header */}
            <text
              x="40"
              y="22"
              textAnchor="middle"
              fill="#7E1C2A"
              fontSize="7"
              fontFamily="monospace"
              fontWeight="700"
              letterSpacing="0.8"
            >
              PRATHA EXP
            </text>
            <text
              x="40"
              y="74"
              textAnchor="middle"
              fill="#2B1B1D"
              fontSize="6.5"
              fontFamily="monospace"
              fontWeight="700"
              letterSpacing="0.6"
            >
              LAST STOP
            </text>
            <text
              x="40"
              y="83"
              textAnchor="middle"
              fill="#7E1C2A"
              fontSize="7.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              2026 · 01
            </text>
          </g>
        </svg>
      </div>

      {/* Circular "Pratha Express" Postmark + Wavy Cancellation Bars across stamp */}
      <div className="absolute right-[26%] top-[2%] w-[19%] aspect-square -rotate-[7deg] opacity-85">
        <svg viewBox="0 0 130 96" className="w-full h-full overflow-visible">
          <defs>
            <path id={postmarkArcTop} d="M 18 48 A 28 28 0 1 1 74 48" />
            <path id={postmarkArcBottom} d="M 16 49 A 30 30 0 0 0 76 49" />
          </defs>
          {/* Outer & Inner Cancellation Rings */}
          <circle
            cx="46"
            cy="48"
            r="35"
            fill="none"
            stroke="#EADBC2"
            strokeOpacity="0.82"
            strokeWidth="1.8"
          />
          <circle
            cx="46"
            cy="48"
            r="23"
            fill="none"
            stroke="#EADBC2"
            strokeOpacity="0.68"
            strokeWidth="1.1"
          />
          <line x1="12" y1="44" x2="80" y2="44" stroke="#EADBC2" strokeOpacity="0.72" strokeWidth="1" />
          <line x1="12" y1="53" x2="80" y2="53" stroke="#EADBC2" strokeOpacity="0.72" strokeWidth="1" />

          <text
            fill="#F4E9D4"
            fillOpacity="0.9"
            fontSize="7.2"
            fontFamily="monospace"
            fontWeight="700"
            letterSpacing="0.9"
          >
            <textPath href={`#${postmarkArcTop}`} startOffset="50%" textAnchor="middle">
              PRATHA EXPRESS
            </textPath>
          </text>
          <text
            x="46"
            y="50.5"
            textAnchor="middle"
            fill="#F4E9D4"
            fillOpacity="0.88"
            fontSize="6.4"
            fontFamily="monospace"
            fontWeight="700"
            letterSpacing="0.6"
          >
            FIRST CLASS
          </text>
          <text
            fill="#EADBC2"
            fillOpacity="0.84"
            fontSize="6.3"
            fontFamily="monospace"
            fontWeight="700"
            letterSpacing="1"
          >
            <textPath href={`#${postmarkArcBottom}`} startOffset="50%" textAnchor="middle">
              2026 · MAIL
            </textPath>
          </text>

          {/* Wavy cancellation ink lines reaching right across the stamp edge */}
          {[36, 44, 52, 60].map((cy) => (
            <path
              key={cy}
              d={`M 79 ${cy} Q 89 ${cy - 3.5} 99 ${cy} T 119 ${cy}`}
              fill="none"
              stroke="#321B1E"
              strokeOpacity="0.68"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

const TRANSMISSION_RAYS = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];

export default function ContactSection({ onOpenResume }) {
  const uid = useId().replace(/:/g, '');
  const prefersReducedMotion = useReducedMotion();

  // State machine: 'sealed' | 'opening' | 'open' | 'folding' | 'transmitting' | 'confirmed'
  const [stage, setStage] = useState('sealed');
  const [openingStep, setOpeningStep] = useState('idle'); // 'cracking' | 'sliding' | 'idle'
  const [isWitchHovered, setIsWitchHovered] = useState(false);

  // Subtle 3D tilt on sealed envelope based on pointer
  const stageRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 130, damping: 22 });
  const sy = useSpring(my, { stiffness: 130, damping: 22 });
  const envRotateX = useTransform(sy, [-0.5, 0.5], [2.8, -2.8]);
  const envRotateY = useTransform(sx, [-0.5, 0.5], [-3.4, 3.4]);

  // Form state & validation
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState({});
  const [formFeedback, setFormFeedback] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formMountedAtRef = useRef(Date.now());

  const timersRef = useRef([]);
  const schedule = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (stage === 'open') {
      formMountedAtRef.current = Date.now();
    }
  }, [stage]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && (stage === 'open' || stage === 'confirmed')) {
        handleReturnToSealed();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage]);

  const handleStageMouseMove = (e) => {
    if (prefersReducedMotion || stage !== 'sealed' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    mx.set(nx);
    my.set(ny);
  };

  const handleStageMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    mx.set(0);
    my.set(0);
    setFormFeedback(null);

    if (prefersReducedMotion) {
      setStage('open');
      return;
    }

    setStage('opening');
    setOpeningStep('cracking');
    // 1. Seal cracks (0ms) -> 2. Flap opens & letter slides out (260ms) -> 3. Full letter opens (1080ms)
    schedule(() => {
      setOpeningStep('sliding');
    }, 260);
    schedule(() => {
      setOpeningStep('idle');
      setStage('open');
    }, 1080);
  };

  const handleReturnToSealed = () => {
    setFormFeedback(null);
    setErrors({});
    setWebsite('');
    setOpeningStep('idle');
    setStage('sealed');
  };

  const triggerSuccessSequence = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setWebsite('');

    if (prefersReducedMotion) {
      setStage('confirmed');
      return;
    }

    // 1. Fold letter back into envelope -> 2. Close flap & emit outward energy -> 3. Confirmation
    setStage('folding');
    schedule(() => {
      setStage('transmitting');
    }, 520);
    schedule(() => {
      setStage('confirmed');
    }, 1450);
  };

  const validate = () => {
    const errs = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      errs.name = 'Please enter your name.';
    } else if (formData.name.length > FIELD_LIMITS.name) {
      errs.name = `Name must be ${FIELD_LIMITS.name} characters or fewer.`;
    }

    if (!trimmedEmail) {
      errs.email = 'Please enter your email address.';
    } else if (formData.email.length > FIELD_LIMITS.email) {
      errs.email = `Email must be ${FIELD_LIMITS.email} characters or fewer.`;
    } else if (!/\S+@\S+\.\S+/.test(trimmedEmail)) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!trimmedSubject) {
      errs.subject = 'Please specify a subject.';
    } else if (formData.subject.length > FIELD_LIMITS.subject) {
      errs.subject = `Subject must be ${FIELD_LIMITS.subject} characters or fewer.`;
    }

    if (!trimmedMessage) {
      errs.message = 'Please write your message.';
    } else if (trimmedMessage.length < 10) {
      errs.message = 'Message should be at least 10 characters.';
    } else if (formData.message.length > FIELD_LIMITS.message) {
      errs.message = `Message must be ${FIELD_LIMITS.message} characters or fewer.`;
    } else {
      const linkMatches = formData.message.match(LINK_PATTERN) || [];
      if (linkMatches.length > MAX_MESSAGE_LINKS) {
        errs.message = 'Please remove extra links from your message.';
      }
    }

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    // Silent honeypot check: discard spam without calling EmailJS
    if (website.length > 0) {
      setErrors({});
      setFormFeedback(null);
      triggerSuccessSequence();
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const isOnlyExtraLinksError =
        Object.keys(validationErrors).length === 1 &&
        validationErrors.message === 'Please remove extra links from your message.';
      setFormFeedback({
        type: 'error',
        headline: isOnlyExtraLinksError ? 'TOO MANY LINKS' : 'MISSING DETAILS',
        message: isOnlyExtraLinksError
          ? 'Please remove extra links from your message.'
          : 'Please complete the highlighted fields on the parchment before sending.'
      });
      return;
    }

    // Silent minimum fill time guard (< 3s after form mount)
    if (Date.now() - formMountedAtRef.current < MIN_FILL_TIME_MS) {
      setErrors({});
      setFormFeedback(null);
      triggerSuccessSequence();
      return;
    }

    // Cooldown guard (60s between real transmissions)
    try {
      const lastSentRaw = window.localStorage.getItem(CONTACT_COOLDOWN_KEY);
      const lastSent = lastSentRaw ? Number(lastSentRaw) : 0;
      if (Number.isFinite(lastSent) && lastSent > 0 && Date.now() - lastSent < COOLDOWN_MS) {
        setErrors({});
        setFormFeedback({
          type: 'error',
          headline: 'PLEASE WAIT',
          message: 'Please wait a minute before sending another message.'
        });
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    setErrors({});
    setFormFeedback(null);
    setIsSending(true);

    const templateParams = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      title: formData.subject.trim(),
      message: formData.message.trim(),
      time: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
      })
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      try {
        window.localStorage.setItem(CONTACT_COOLDOWN_KEY, String(Date.now()));
      } catch {
        // Ignore storage access errors
      }

      // Clear the form only after successful EmailJS delivery
      triggerSuccessSequence();
    } catch {
      console.error('EmailJS delivery failed.');
      setFormFeedback({
        type: 'error',
        headline: 'DELIVERY FAILED',
        message:
          "We couldn't transmit your letter right now. Please try again in a moment or reach out via Primary Email below."
      });
    } finally {
      setIsSending(false);
    }
  };

  const copyEmailToClipboard = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(personalProfile.email);
    setCopiedEmail(true);
    schedule(() => setCopiedEmail(false), 2500);
  };

  const isFlapOpen =
    (stage === 'opening' && openingStep === 'sliding') || stage === 'open';
  const isLetterEmerging =
    (stage === 'opening' && openingStep === 'sliding') || stage === 'open' || stage === 'folding';
  const isFormVisible = stage === 'open';

  return (
    <StationWrapper
      id="contact"
      stationLabel="Last Stop · Contact"
      title="Last Stop"
      guardianLine="Last stop. Write to me."
    >
      {/* ============================================================ */}
      {/* ALWAYS-VISIBLE DIRECT CHANNELS (EMAIL VISIBLE WITHOUT CLICK) */}
      {/* ============================================================ */}
      <div className="mb-10 rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] shadow-brand-sm p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Primary Email + Copy */}
          <div className="flex-1 min-w-[260px] flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34]">
            <a
              href={`mailto:${personalProfile.email}`}
              className="flex items-center gap-3 min-w-0"
            >
              <span className="w-9 h-9 rounded-lg bg-[#C92336]/15 dark:bg-[#D72638]/20 flex items-center justify-center text-[#C92336] dark:text-[#D72638] shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-[#6E6665] dark:text-[#A0A0A8]">
                  Direct Email
                </span>
                <span className="block text-sm font-bold text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] break-all transition-colors">
                  {personalProfile.email}
                </span>
              </div>
            </a>

            <button
              type="button"
              onClick={copyEmailToClipboard}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#1E1E24] hover:bg-[#C92336] dark:hover:bg-[#D72638] text-[#201B1C] dark:text-[#E8DCC6] hover:text-white text-xs sm:text-sm font-semibold border border-[#DED6CE] dark:border-[#2A2A34] transition-colors shrink-0 cursor-pointer"
              title="Copy email address"
            >
              {copiedEmail ? (
                <CheckCircle className="w-4 h-4 text-[#C92336] dark:text-[#E8DCC6]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* GitHub, LinkedIn & Resume */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={personalProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] text-sm font-semibold text-[#201B1C] dark:text-[#F8F8F8] transition-colors"
            >
              <Github className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>

            <a
              href={personalProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] text-sm font-semibold text-[#201B1C] dark:text-[#F8F8F8] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] text-sm font-semibold text-[#201B1C] dark:text-[#F8F8F8] transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
              <span>Resume</span>
            </button>

            <a
              href={personalProfile.resumeLink}
              download="Pratha_Vaibhav_More_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white text-sm font-semibold shadow-brand-sm hover:opacity-95 transition-opacity"
            >
              <Download className="w-4 h-4" />
              <span>PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* CENTRE STAGE — CRIMSON ENVELOPE DIRECTLY ON PAGE BACKGROUND  */}
      {/* ============================================================ */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        style={{ perspective: 1500 }}
        className="relative px-2 py-8 sm:px-6 sm:py-12 flex flex-col items-center justify-center min-h-[380px] sm:min-h-[440px]"
      >
        {/* Shared Crimson Cotton-Rag Fibre Texture Filter */}
        <svg className="absolute w-0 h-0 overflow-hidden" aria-hidden="true">
          <defs>
            <filter id={`${uid}-crimson-fibre`} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.78"
                numOctaves="4"
                seed="7"
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.96  0 0 0 0 0.78  0 0 0 0 0.74  0 0 0 0.14 0"
              />
            </filter>
          </defs>
        </svg>

          {/* ---------------------------------------------------------- */}
          {/* UNFOLDED IVORY PARCHMENT LETTER (CONTACT FORM)             */}
          {/* Appears smoothly above/from the opened 3D envelope         */}
          {/* ---------------------------------------------------------- */}
          <AnimatePresence>
            {isFormVisible && (
              <motion.div
                key="unfolded-letter-form"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 90, scaleY: 0.42, scaleX: 0.86 }
                }
                animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 80, scaleY: 0.36, scaleX: 0.82 }
                }
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'bottom center' }}
                className="relative z-40 w-full max-w-2xl mb-[-36px] sm:mb-[-48px]"
              >
                {/* Theme-Aware Physical Parchment Letter: Light = Warm Ivory | Dark = Dark Rose Parchment */}
                <div className="relative rounded-3xl p-[2px] bg-gradient-to-b from-[#D8C7AD] via-[#B89D78] to-[#D8C7AD] dark:from-[#C8B293]/80 dark:via-[#7E1C2A]/85 dark:to-[#B59872]/80 shadow-[0_32px_80px_-15px_rgba(0,0,0,0.45),0_12px_28px_-8px_rgba(126,28,42,0.28)] dark:shadow-[0_34px_85px_-12px_rgba(0,0,0,0.85),0_0_42px_-12px_rgba(126,28,42,0.45)] transition-colors duration-500">
                  <div className="relative rounded-[22px] p-6 sm:p-9 text-[#201B1C] dark:text-[#E8DCC6] overflow-hidden transition-colors duration-500">
                    {/* Light Mode Layer: Warm Ivory Paper + Soft Cream Undertone */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-500"
                      style={{
                        background:
                          'radial-gradient(ellipse at 25% 15%, rgba(255, 253, 248, 0.95) 0%, transparent 55%), linear-gradient(165deg, #FDFBF7 0%, #F5F2ED 52%, #ECE7E0 100%)'
                      }}
                    />

                    {/* Dark Mode Layer: Deep Rose-Brown Paper + Muted Burgundy Undertones & Atmospheric Reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          'radial-gradient(ellipse at 78% 12%, rgba(126, 28, 42, 0.36) 0%, rgba(74, 15, 25, 0.18) 48%, transparent 78%), radial-gradient(ellipse at 18% 88%, rgba(201, 35, 54, 0.14) 0%, transparent 60%), linear-gradient(165deg, #29151A 0%, #1E0F13 52%, #14090D 100%)'
                      }}
                    />

                    {/* Layered Fine Parchment Fiber Texture Overlay (Shared Across Themes) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.045] dark:opacity-[0.07]"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(135deg, rgba(216,199,173,0.45) 0px, rgba(216,199,173,0.45) 1px, transparent 1px, transparent 7px), repeating-linear-gradient(45deg, rgba(126,28,42,0.25) 0px, rgba(126,28,42,0.25) 1px, transparent 1px, transparent 11px)'
                      }}
                    />

                    {/* Soft Atmospheric Top Glass/Paper Specular Reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-white/35 dark:from-[#E8DCC6]/[0.07] to-transparent transition-colors duration-500"
                    />

                    {/* Embossed Inner Metallic / Champagne Frame + Crimson Decorative Details */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-2xl border border-[#D8C7AD]/75 dark:border-[#D8C7AD]/30 shadow-[inset_0_0_24px_rgba(216,199,173,0.22)] dark:shadow-[inset_0_0_34px_rgba(12,4,7,0.7)] transition-colors duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-12 h-1 rounded-b-full bg-gradient-to-r from-transparent via-[#C92336]/75 dark:via-[#C92336]/65 to-transparent transition-colors duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 inset-x-16 h-[2px] rounded-t-full bg-gradient-to-r from-transparent via-[#D8C7AD] dark:via-[#D8C7AD]/45 to-transparent transition-colors duration-500"
                    />

                    {/* Letter Header & Close/Seal Control */}
                    <div className="relative z-10 flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#DED6CE] dark:border-[#D8C7AD]/20 transition-colors duration-500">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C92336] to-[#7E1C2A] border border-[#D8C7AD] dark:border-[#D8C7AD]/60 flex items-center justify-center shadow-sm shrink-0">
                          <Feather className="w-4 h-4 text-[#F5F2ED]" />
                        </div>
                        <div>
                          <div className="text-xs font-mono font-bold tracking-[0.22em] text-[#7E1C2A] dark:text-[#D8C7AD] uppercase transition-colors duration-500">
                            SEALED CORRESPONDENCE // {personalProfile.email}
                          </div>
                          <h3 className="text-xl sm:text-2xl font-extrabold font-display text-[#C92336] dark:text-[#E8DCC6] tracking-tight transition-colors duration-500">
                            Compose Your Letter
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleReturnToSealed}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#150A0E]/85 hover:bg-[#ECE7E0] dark:hover:bg-[#7E1C2A]/35 border border-[#DED6CE] dark:border-[#D8C7AD]/30 hover:border-[#C92336] dark:hover:border-[#C92336] text-xs font-mono font-bold text-[#201B1C] dark:text-[#E8DCC6] transition-colors duration-300 cursor-pointer shrink-0"
                        title="Fold & return to sealed envelope (Esc)"
                      >
                        <X className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D8C7AD]" />
                        <span className="hidden sm:inline">Seal Envelope</span>
                      </button>
                    </div>

                    {/* Validation Error Feedback */}
                    {formFeedback && formFeedback.type === 'error' && (
                      <div className="relative z-10 mb-5 p-3.5 rounded-xl bg-[#C92336]/10 dark:bg-[#7E1C2A]/35 border border-[#C92336]/45 dark:border-[#C92336]/65 text-xs flex items-start gap-2.5 text-[#7E1C2A] dark:text-[#F5EFE6] transition-colors duration-300">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#C92336] dark:text-[#FF5C6E]" />
                        <div>
                          <span className="font-mono font-bold block text-xs">
                            {formFeedback.headline}
                          </span>
                          <span>{formFeedback.message}</span>
                        </div>
                      </div>
                    )}

                    {/* Spacious Theme-Adaptive Parchment Form */}
                    <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="letter-name"
                            className="block text-xs font-mono font-bold tracking-wider text-[#7E1C2A] dark:text-[#D8C7AD] mb-1.5 transition-colors duration-500"
                          >
                            YOUR NAME <span className="text-[#C92336]">*</span>
                          </label>
                          <input
                            id="letter-name"
                            type="text"
                            maxLength={FIELD_LIMITS.name}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Alex Mercer"
                            className={`w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-[#12080B]/75 border ${
                              errors.name
                                ? 'border-[#C92336]'
                                : 'border-[#DED6CE] dark:border-[#D8C7AD]/25 focus:border-[#C92336] dark:focus:border-[#C92336]'
                            } outline-none focus:ring-2 focus:ring-[#C92336]/30 dark:focus:ring-[#D8C7AD]/40 focus-visible:ring-2 focus-visible:ring-[#C92336] dark:focus-visible:ring-[#E8DCC6] text-sm text-[#201B1C] dark:text-[#F5EFE6] placeholder:text-[#6E6665]/60 dark:placeholder:text-[#D8C7AD]/40 transition-all duration-300 shadow-inner`}
                          />
                          {errors.name && (
                            <p className="text-xs text-[#C92336] dark:text-[#FF7887] font-bold mt-1">{errors.name}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="letter-email"
                            className="block text-xs font-mono font-bold tracking-wider text-[#7E1C2A] dark:text-[#D8C7AD] mb-1.5 transition-colors duration-500"
                          >
                            EMAIL ADDRESS <span className="text-[#C92336]">*</span>
                          </label>
                          <input
                            id="letter-email"
                            type="email"
                            maxLength={FIELD_LIMITS.email}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="e.g. alex@company.com"
                            className={`w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-[#12080B]/75 border ${
                              errors.email
                                ? 'border-[#C92336]'
                                : 'border-[#DED6CE] dark:border-[#D8C7AD]/25 focus:border-[#C92336] dark:focus:border-[#C92336]'
                            } outline-none focus:ring-2 focus:ring-[#C92336]/30 dark:focus:ring-[#D8C7AD]/40 focus-visible:ring-2 focus-visible:ring-[#C92336] dark:focus-visible:ring-[#E8DCC6] text-sm text-[#201B1C] dark:text-[#F5EFE6] placeholder:text-[#6E6665]/60 dark:placeholder:text-[#D8C7AD]/40 transition-all duration-300 shadow-inner`}
                          />
                          {errors.email && (
                            <p className="text-xs text-[#C92336] dark:text-[#FF7887] font-bold mt-1">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="letter-subject"
                          className="block text-xs font-mono font-bold tracking-wider text-[#7E1C2A] dark:text-[#D8C7AD] mb-1.5 transition-colors duration-500"
                        >
                          SUBJECT <span className="text-[#C92336]">*</span>
                        </label>
                        <input
                          id="letter-subject"
                          type="text"
                          maxLength={FIELD_LIMITS.subject}
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="Collaboration on AI Project / Opportunity"
                          className={`w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-[#12080B]/75 border ${
                            errors.subject
                              ? 'border-[#C92336]'
                              : 'border-[#DED6CE] dark:border-[#D8C7AD]/25 focus:border-[#C92336] dark:focus:border-[#C92336]'
                          } outline-none focus:ring-2 focus:ring-[#C92336]/30 dark:focus:ring-[#D8C7AD]/40 focus-visible:ring-2 focus-visible:ring-[#C92336] dark:focus-visible:ring-[#E8DCC6] text-sm text-[#201B1C] dark:text-[#F5EFE6] placeholder:text-[#6E6665]/60 dark:placeholder:text-[#D8C7AD]/40 transition-all duration-300 shadow-inner`}
                        />
                        {errors.subject && (
                          <p className="text-xs text-[#C92336] dark:text-[#FF7887] font-bold mt-1">{errors.subject}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="letter-message"
                          className="block text-xs font-mono font-bold tracking-wider text-[#7E1C2A] dark:text-[#D8C7AD] mb-1.5 transition-colors duration-500"
                        >
                          MESSAGE <span className="text-[#C92336]">*</span>
                        </label>
                        <textarea
                          id="letter-message"
                          rows={4}
                          maxLength={FIELD_LIMITS.message}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Write your message here..."
                          className={`w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-[#12080B]/75 border ${
                            errors.message
                              ? 'border-[#C92336]'
                              : 'border-[#DED6CE] dark:border-[#D8C7AD]/25 focus:border-[#C92336] dark:focus:border-[#C92336]'
                          } outline-none focus:ring-2 focus:ring-[#C92336]/30 dark:focus:ring-[#D8C7AD]/40 focus-visible:ring-2 focus-visible:ring-[#C92336] dark:focus-visible:ring-[#E8DCC6] text-sm text-[#201B1C] dark:text-[#F5EFE6] placeholder:text-[#6E6665]/60 dark:placeholder:text-[#D8C7AD]/40 transition-all duration-300 resize-none shadow-inner`}
                        />
                        {errors.message && (
                          <p className="text-xs text-[#C92336] dark:text-[#FF7887] font-bold mt-1">{errors.message}</p>
                        )}
                      </div>

                      <div className="pt-1 space-y-2">
                        <button
                          type="submit"
                          disabled={isSending}
                          aria-busy={isSending}
                          className="group w-full inline-flex items-center justify-center gap-2.5 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-[#C92336] via-[#9E1C2A] to-[#7E1C2A] hover:from-[#D72638] hover:to-[#7E1C2A] text-white font-display font-extrabold text-xs sm:text-sm tracking-[0.18em] uppercase border border-[#D8C7AD]/60 dark:border-[#D8C7AD]/45 shadow-[0_12px_30px_-6px_rgba(201,35,54,0.45)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all cursor-pointer"
                        >
                          <Send className="w-4 h-4 text-[#F5F2ED] group-hover:translate-x-0.5 transition-transform" />
                          <span>{isSending ? 'SENDING LETTER...' : 'SEND LETTER'}</span>
                        </button>
                        <p className="text-xs text-center font-mono text-[#6E6665] dark:text-[#D8C7AD]/75 transition-colors duration-500">
                          Validates fields and delivers your letter directly to {personalProfile.email}.
                        </p>
                      </div>

                      {/* Honeypot field for automated spam bots (hidden visually, not display:none) */}
                      <input
                        type="text"
                        name="contact_ref_id"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        tabIndex={-1}
                        autoComplete="new-password"
                        aria-hidden="true"
                        className="!mt-0"
                        style={{
                          position: 'absolute',
                          left: '-9999px',
                          width: '1px',
                          height: '1px',
                          opacity: 0,
                          pointerEvents: 'none'
                        }}
                      />
                    </form>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ---------------------------------------------------------- */}
          {/* PHYSICAL HEAVY-STOCK CRIMSON ENVELOPE RESTING ON DESK       */}
          {/* ---------------------------------------------------------- */}
          <motion.div
            animate={
              isFormVisible
                ? { scale: 0.72, y: 12, rotate: 0, opacity: 0.88 }
                : {
                    scale: 1,
                    y: 0,
                    rotate: prefersReducedMotion ? 0 : stage === 'sealed' ? -0.75 : 0,
                    opacity: 1
                  }
            }
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.45, ease: 'easeOut' }}
            style={
              prefersReducedMotion || stage !== 'sealed'
                ? { transformStyle: 'preserve-3d' }
                : {
                    rotateX: envRotateX,
                    rotateY: envRotateY,
                    transformStyle: 'preserve-3d'
                  }
            }
            className="relative z-30 w-full max-w-[332px] sm:max-w-[480px] md:max-w-[530px]"
          >
            {/* Resting Contact Shadow Beneath Envelope Directly on Page Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3.5 inset-x-4 h-7 rounded-[999px] bg-black/35 dark:bg-black/75 blur-md"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 inset-x-1 h-3 rounded-xl bg-black/25 dark:bg-black/60 blur-[3px]"
            />

            {/* Outward Crimson & Champagne Transmission Energy Rays */}
            <AnimatePresence>
              {stage === 'transmitting' && !prefersReducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0.9 }}
                    animate={{ scale: 1.9, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="w-64 h-64 rounded-full border-2 border-[#C92336] shadow-[0_0_40px_rgba(201,35,54,0.8)]"
                  />
                  {TRANSMISSION_RAYS.map((deg, idx) => {
                    const rad = (deg * Math.PI) / 180;
                    const tx = Math.cos(rad) * 210;
                    const ty = Math.sin(rad) * 145;
                    return (
                      <motion.span
                        key={deg}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 1.1 }}
                        animate={{ x: tx, y: ty, opacity: 0, scale: 0.4 }}
                        transition={{ duration: 0.85, delay: idx * 0.02, ease: 'easeOut' }}
                        className="absolute w-2.5 h-2.5 rounded-full"
                        style={{
                          backgroundColor: idx % 2 === 0 ? '#FF263F' : '#D8C7AD',
                          boxShadow: `0 0 12px ${idx % 2 === 0 ? '#C92336' : '#D8C7AD'}`
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </AnimatePresence>

            {/* Realistic 3D Thick Crimson Paper Envelope Wrapper */}
            <div
              className="relative w-full aspect-[16/10.6] transition-all duration-500 shadow-[0_18px_36px_-8px_rgba(24,10,14,0.42),0_6px_14px_rgba(24,10,14,0.24)] dark:shadow-[0_22px_40px_-8px_rgba(0,0,0,0.85),0_6px_14px_rgba(0,0,0,0.6)] rounded-xl"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* THICK PAPER STACK / CARDSTOCK EDGE DEPTH */}
              <div
                aria-hidden="true"
                style={{ transform: 'translateZ(-7px)' }}
                className="absolute inset-0 rounded-xl bg-[#34050D] border border-[#5D0D1A]"
              />
              <div
                aria-hidden="true"
                style={{ transform: 'translateZ(-3.5px)' }}
                className="absolute inset-0 rounded-xl bg-[#490813] border border-[#771222]/75"
              />

              {/* BACK ENVELOPE WALL & WARM CREAM LINING */}
              <div className="absolute inset-0 rounded-xl overflow-hidden bg-gradient-to-b from-[#450913] via-[#5C0E1B] to-[#34060E] border border-[#8E1B2D]/60 shadow-[inset_0_8px_22px_rgba(0,0,0,0.65)]">
                {/* Warm lamp spill & cream pocket highlight when open */}
                <motion.div
                  aria-hidden="true"
                  animate={{ opacity: isFlapOpen ? 0.92 : 0.2 }}
                  transition={{ duration: 0.42 }}
                  className="absolute inset-x-5 top-0 h-[55%] rounded-b-full blur-md"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 8%, rgba(247, 238, 222, 0.72), rgba(216, 199, 173, 0.36) 52%, transparent 82%)'
                  }}
                />
              </div>

              {/* EMERGING LETTER SHEET SLIDING OUT OF ENVELOPE POCKET */}
              <motion.div
                aria-hidden="true"
                animate={{
                  y: isLetterEmerging ? '-34%' : '14%',
                  opacity: isLetterEmerging ? 1 : 0,
                  scale: isLetterEmerging ? 0.96 : 0.91
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.05 : 0.56,
                  delay: stage === 'opening' ? 0.14 : 0,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className={`pointer-events-none absolute inset-x-[9%] top-[10%] h-[80%] rounded-lg bg-gradient-to-b from-[#FCF8F0] to-[#EAE1D2] border border-[#D4C3A8] shadow-[0_14px_28px_rgba(0,0,0,0.45)] p-4 sm:p-5 flex flex-col justify-between ${
                  stage === 'opening' ? 'z-[25]' : 'z-10'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#D8CBB8] pb-2">
                  <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#7E1C2A]">
                    PRATHA EXPRESS // LETTER
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#8E1526]" />
                </div>
                <div className="space-y-2.5 opacity-45">
                  <div className="h-2 w-2/3 rounded bg-[#7E1C2A]/35" />
                  <div className="h-2 w-full rounded bg-[#6E6665]/30" />
                  <div className="h-2 w-4/5 rounded bg-[#6E6665]/30" />
                </div>
              </motion.div>

              {/* FRONT POCKET — FOLDED PAPER WINGS, BOTTOM TRIANGLE & FIBRE TEXTURE */}
              <div className="pointer-events-none absolute inset-0 z-20 rounded-xl overflow-hidden border border-[#2C040B]/70 shadow-[inset_0_0_24px_rgba(0,0,0,0.45)]">
                {/* Left Folded Wing */}
                <div
                  style={{
                    clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
                    background:
                      'linear-gradient(128deg, #8F1526 0%, #720E1D 62%, #4D0812 100%)'
                  }}
                  className="absolute inset-0"
                />
                {/* Right Folded Wing */}
                <div
                  style={{
                    clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
                    background:
                      'linear-gradient(232deg, #871323 0%, #6B0D1B 62%, #470710 100%)'
                  }}
                  className="absolute inset-0"
                />
                {/* Bottom Folded Triangle Overlapping Wings (with realistic overlap drop shadow) */}
                <div
                  style={{
                    clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)',
                    background:
                      'linear-gradient(180deg, #9C182B 0%, #7A1020 52%, #520914 100%)'
                  }}
                  className="absolute inset-0 drop-shadow-[0_-6px_10px_rgba(8,2,4,0.62)]"
                />

                {/* Crimson Paper Fibre Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-75"
                  style={{ filter: `url(#${uid}-crimson-fibre)` }}
                />

                {/* Physical Crease Folds, Recessed Seams & Soft Edge Vignette */}
                <svg
                  viewBox="0 0 540 358"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                >
                  {/* Deep crease shadow along overlapping bottom fold */}
                  <path
                    d="M 1 357 L 270 149 L 539 357"
                    stroke="#1D0307"
                    strokeOpacity="0.65"
                    strokeWidth="2.8"
                  />
                  {/* Subtle top edge light catching paper crease */}
                  <path
                    d="M 2 356 L 270 151 L 538 356"
                    stroke="#F4C8BF"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  {/* Wing center fold creases */}
                  <path
                    d="M 2 3 L 270 185 L 538 3"
                    stroke="#1C0307"
                    strokeOpacity="0.42"
                    strokeWidth="1.6"
                  />
                  {/* Soft thick cut-paper outer edge bevel */}
                  <rect
                    x="1"
                    y="1"
                    width="538"
                    height="356"
                    rx="11"
                    stroke="#F4C8BF"
                    strokeOpacity="0.16"
                    strokeWidth="1.4"
                  />
                </svg>

                {/* Warm Overhead Lamp Spill Across Bottom Fold */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 75% 65% at 50% 18%, rgba(255, 224, 184, 0.12) 0%, transparent 65%)'
                  }}
                />
              </div>

              {/* HINGED TOP TRIANGULAR FLAP + PAPER FIBRE + STAMP & POSTMARK */}
              <motion.div
                animate={{
                  rotateX: isFlapOpen ? 142 : 0
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.05 : 0.62,
                  delay: stage === 'opening' ? 0.02 : 0,
                  ease: [0.22, 1, 0.36, 1]
                }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: isFlapOpen ? 15 : 30
                }}
                className="absolute inset-0 pointer-events-none"
              >
                {/* FLAP FRONT FACE (Visible when sealed) */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0"
                >
                  {/* Triangular Thick Crimson Flap */}
                  <div
                    style={{
                      clipPath: 'polygon(0 0, 100% 0, 50% 66%)',
                      background:
                        'linear-gradient(176deg, #A91B2F 0%, #861323 48%, #610B18 100%)'
                    }}
                    className="absolute inset-0 rounded-t-xl drop-shadow-[0_11px_14px_rgba(8,2,4,0.65)]"
                  >
                    {/* Heavy Cotton Fibre Grain on Flap */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-75"
                      style={{ filter: `url(#${uid}-crimson-fibre)` }}
                    />
                    {/* Natural Warm Top-Lamp Lighting Gradient */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(ellipse 72% 68% at 50% 10%, rgba(255, 224, 184, 0.16) 0%, transparent 72%)'
                      }}
                    />
                    {/* Postage Stamp & "Pratha Express" Postmark */}
                    <PostageAndPostmark uid={uid} />
                  </div>

                  {/* Flap Bevelled Paper Thickness & Top Hinge Crease */}
                  <svg
                    viewBox="0 0 540 358"
                    fill="none"
                    preserveAspectRatio="none"
                    className="relative z-20 w-full h-full"
                  >
                    {/* Subtle hinge crease along top fold */}
                    <line
                      x1="4"
                      y1="2.5"
                      x2="536"
                      y2="2.5"
                      stroke="#2B040A"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                    />
                    {/* Soft bevelled paper thickness highlight on triangular cut edge */}
                    <path
                      d="M 2 2 L 270 235 L 538 2"
                      stroke="#F4C8BF"
                      strokeOpacity="0.24"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 14 9 L 270 221 L 526 9"
                      stroke="#2B040A"
                      strokeOpacity="0.28"
                      strokeWidth="0.9"
                    />
                  </svg>
                </div>

                {/* FLAP INNER BACK FACE (Warm Cream Paper Lining Visible When Opened) */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateX(180deg)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 66%)',
                    background:
                      'linear-gradient(180deg, #E8DAC3 0%, #D1BB98 54%, #7A1020 100%)'
                  }}
                  className="absolute inset-0 rounded-t-xl border-t border-[#7A1020]/50"
                >
                  <svg
                    viewBox="0 0 540 358"
                    fill="none"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                  >
                    <path
                      d="M 2 2 L 270 235 L 538 2"
                      stroke="#7A1020"
                      strokeOpacity="0.65"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </motion.div>

              {/* 3D GUARDIAN WAX SEAL CENTERED ON FLAP TIP (Cracks open on click) */}
              {(stage === 'sealed' || stage === 'opening') && (
                <div className="pointer-events-auto absolute left-1/2 top-[63%] -translate-x-1/2 -translate-y-1/2 z-[35] flex items-center justify-center">
                  <GuardianWaxSeal
                    uid={uid}
                    isCracking={stage === 'opening'}
                    isHovered={isWitchHovered}
                    prefersReducedMotion={Boolean(prefersReducedMotion)}
                    onOpen={handleOpenEnvelope}
                    onHoverStart={() => setIsWitchHovered(true)}
                    onHoverEnd={() => setIsWitchHovered(false)}
                  />
                </div>
              )}
            </div>
          </motion.div>

          {/* ---------------------------------------------------------- */}
          {/* INSTRUCTION / STATUS BELOW THE ENVELOPE                    */}
          {/* ---------------------------------------------------------- */}
          <div className="mt-7 text-center z-30">
            {stage === 'sealed' && (
              <button
                type="button"
                onClick={handleOpenEnvelope}
                onMouseEnter={() => setIsWitchHovered(true)}
                onMouseLeave={() => setIsWitchHovered(false)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#D8C7AD]/40 text-xs font-mono font-bold tracking-[0.2em] text-[#C92336] dark:text-[#E8DCC6] shadow-brand-sm hover:border-[#C92336] dark:hover:border-[#D72638] transition-colors cursor-pointer uppercase"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" />
                <span>BREAK WAX SEAL TO OPEN</span>
              </button>
            )}

            {(stage === 'opening' || stage === 'folding' || stage === 'transmitting') && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#D8C7AD]/40 text-xs font-mono font-bold tracking-[0.2em] text-[#201B1C] dark:text-[#E8DCC6] uppercase shadow-brand-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638] animate-pulse" />
                <span>
                  {stage === 'opening'
                    ? openingStep === 'cracking'
                      ? 'CRACKING WAX SEAL...'
                      : 'OPENING LETTER...'
                    : 'LETTER READY FOR TRANSMISSION'}
                </span>
              </div>
            )}

            {stage === 'confirmed' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md mx-auto rounded-2xl p-4 bg-white dark:bg-[#1E1E24] border border-[#C92336]/50 dark:border-[#D72638]/55 shadow-brand-md space-y-2"
              >
                <div className="inline-flex items-center gap-2 text-sm font-bold text-[#C92336] dark:text-[#E8DCC6]">
                  <CheckCircle className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                  <span>Your message has been transmitted successfully!</span>
                </div>
                <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8]">
                  Your letter has been sent directly to{' '}
                  <span className="font-bold text-[#201B1C] dark:text-[#F8F8F8]">
                    {personalProfile.email}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={handleReturnToSealed}
                  className="text-sm font-bold text-[#C92336] dark:text-[#D8C7AD] hover:underline cursor-pointer pt-1"
                >
                  Compose Another Letter →
                </button>
              </motion.div>
            )}
          </div>
      </div>
    </StationWrapper>
  );
}
