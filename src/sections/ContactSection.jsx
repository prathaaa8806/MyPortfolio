import React, { useState, useEffect, useRef } from 'react';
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

const GUARDIAN_SPARKS = [
  { id: 'gs1', x: '16%', y: '34%', dx: -10, dy: -14, delay: 0, dur: 2.6, color: '#FF263F' },
  { id: 'gs2', x: '78%', y: '36%', dx: 10, dy: -16, delay: 0.4, dur: 2.9, color: '#E8DCC6' },
  { id: 'gs3', x: '22%', y: '44%', dx: -7, dy: -12, delay: 1.0, dur: 2.5, color: '#C92336' },
  { id: 'gs4', x: '72%', y: '44%', dx: 8, dy: -13, delay: 1.4, dur: 3.1, color: '#D8C7AD' }
];

const TRANSMISSION_RAYS = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];

export default function ContactSection({ onOpenResume }) {
  const prefersReducedMotion = useReducedMotion();

  // State machine: 'sealed' | 'opening' | 'open' | 'folding' | 'transmitting' | 'confirmed'
  const [stage, setStage] = useState('sealed');
  const [isWitchHovered, setIsWitchHovered] = useState(false);

  // Subtle 3D tilt on sealed envelope based on pointer
  const stageRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 130, damping: 22 });
  const sy = useSpring(my, { stiffness: 130, damping: 22 });
  const envRotateX = useTransform(sy, [-0.5, 0.5], [4.5, -4.5]);
  const envRotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);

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
    schedule(() => {
      setStage('open');
    }, 950);
  };

  const handleReturnToSealed = () => {
    setFormFeedback(null);
    setErrors({});
    setWebsite('');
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

  const isFlapOpen = stage === 'opening' || stage === 'open';
  const isLetterEmerging = stage === 'opening' || stage === 'open' || stage === 'folding';
  const isFormVisible = stage === 'open';

  return (
    <section
      id="contact"
      className="relative pt-10 pb-20 sm:pt-14 sm:pb-24 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================ */}
        {/* TOP HEADER                                                   */}
        {/* ============================================================ */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center text-center mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#C92336] dark:text-[#E8DCC6] font-mono text-xs font-bold mb-3 shadow-brand-sm">
            <Feather className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" />
            <span>07 // THE ENCHANTED LETTER</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-[#201B1C] dark:text-[#F8F8F8]">
            LET'S BUILD SOMETHING{' '}
            <span className="bg-gradient-to-r from-[#C92336] via-[#7E1C2A] to-[#C92336] dark:from-[#D72638] dark:via-[#E8DCC6] dark:to-[#D72638] bg-clip-text text-transparent">
              INTELLIGENT.
            </span>
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-[#6E6665] dark:text-[#A0A0A8] max-w-xl font-medium">
            Have an idea, project or opportunity? Send me a letter.
          </p>
        </motion.div>

        {/* ============================================================ */}
        {/* CENTRE STAGE — LARGE PHYSICAL 3D CRIMSON ENVELOPE & LETTER   */}
        {/* ============================================================ */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          style={{ perspective: 1500 }}
          className="relative flex flex-col items-center justify-center min-h-[430px] sm:min-h-[490px] mb-12"
        >
          {/* Soft Atmospheric Radial Backglow Behind Envelope */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[540px] h-[280px] sm:h-[360px] rounded-full blur-3xl transition-opacity duration-500 ${
              isWitchHovered || stage !== 'sealed'
                ? 'opacity-40 dark:opacity-50'
                : 'opacity-25 dark:opacity-35'
            }`}
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(201, 35, 54, 0.36) 0%, rgba(126, 28, 42, 0.2) 50%, transparent 78%)'
            }}
          />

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
          {/* PHYSICAL 3D DEEP-CRIMSON ENVELOPE ASSEMBLY                 */}
          {/* Remains visibly anchored below unfolded letter             */}
          {/* ---------------------------------------------------------- */}
          <motion.div
            animate={
              isFormVisible
                ? { scale: 0.72, y: 12, opacity: 0.85 }
                : prefersReducedMotion
                ? { scale: 1, y: 0, opacity: 1 }
                : { scale: 1, y: [0, -8, 0], opacity: 1 }
            }
            transition={
              isFormVisible
                ? { duration: 0.45, ease: 'easeOut' }
                : {
                    y: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' },
                    scale: { duration: 0.4 }
                  }
            }
            style={
              prefersReducedMotion || stage !== 'sealed'
                ? { transformStyle: 'preserve-3d' }
                : {
                    rotateX: envRotateX,
                    rotateY: envRotateY,
                    transformStyle: 'preserve-3d'
                  }
            }
            className="relative z-30 w-full max-w-[340px] sm:max-w-[490px] md:max-w-[540px]"
          >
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

            {/* Realistic 3D Envelope Body Wrapper */}
            <div
              className={`relative w-full aspect-[16/10.6] transition-all duration-500 ${
                isWitchHovered && stage === 'sealed'
                  ? 'drop-shadow-[0_28px_60px_rgba(201,35,54,0.42)]'
                  : 'drop-shadow-[0_26px_48px_rgba(11,11,14,0.52)]'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* EXTRUDED PHYSICAL PAPER DEPTH / RIM THICKNESS */}
              <div
                aria-hidden="true"
                style={{ transform: 'translateZ(-10px)' }}
                className="absolute inset-0 rounded-2xl bg-[#3D0711] border border-[#7E1C2A]"
              />

              {/* BACK ENVELOPE WALL & WARM CHAMPAGNE INNER FOIL LINING */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-b from-[#4E0B16] via-[#681220] to-[#3A0710] border border-[#D8C7AD]/50 shadow-inner">
                {/* Warm Champagne Light Emerging Inside Pocket When Opening */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    opacity: isFlapOpen ? 0.92 : 0.25
                  }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-x-4 top-0 h-[55%] rounded-b-full blur-md"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 10%, rgba(245, 242, 237, 0.72), rgba(216, 199, 173, 0.45) 48%, transparent 80%)'
                  }}
                />
              </div>

              {/* EMERGING THEME-AWARE PARCHMENT LETTER SLIP INSIDE POCKET */}
              <motion.div
                aria-hidden="true"
                animate={{
                  y: isLetterEmerging ? '-46%' : '14%',
                  opacity: isLetterEmerging ? 1 : 0,
                  scale: isLetterEmerging ? 0.96 : 0.9
                }}
                transition={{
                  duration: 0.52,
                  delay: stage === 'opening' ? 0.28 : 0,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className={`pointer-events-none absolute inset-x-[9%] top-[10%] h-[78%] rounded-xl bg-gradient-to-b from-[#FCF9F3] to-[#ECE7E0] dark:from-[#29151A] dark:to-[#170A0E] border-2 border-[#D8C7AD] dark:border-[#C8B293]/55 shadow-xl p-4 flex flex-col justify-between transition-colors duration-500 ${
                  stage === 'opening' ? 'z-[25]' : 'z-10'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#DED6CE] dark:border-[#D8C7AD]/25 pb-2">
                  <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#7E1C2A] dark:text-[#D8C7AD]">
                    SIGNAL // P. V. MORE
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#C92336]" />
                </div>
                <div className="space-y-2 opacity-40">
                  <div className="h-2 w-2/3 rounded bg-[#7E1C2A]/30 dark:bg-[#D8C7AD]/35" />
                  <div className="h-2 w-full rounded bg-[#6E6665]/25 dark:bg-[#D8C7AD]/20" />
                  <div className="h-2 w-4/5 rounded bg-[#6E6665]/25 dark:bg-[#D8C7AD]/20" />
                </div>
              </motion.div>

              {/* FRONT POCKET — FOLDED PAPER WINGS & BOTTOM TRIANGLE */}
              <div className="pointer-events-none absolute inset-0 z-20 rounded-2xl overflow-hidden">
                {/* Left Folded Wing */}
                <div
                  style={{
                    clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
                    background:
                      'linear-gradient(125deg, #A3192B 0%, #7E1C2A 58%, #540D18 100%)'
                  }}
                  className="absolute inset-0"
                />
                {/* Right Folded Wing */}
                <div
                  style={{
                    clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
                    background:
                      'linear-gradient(235deg, #9C1728 0%, #741623 58%, #4C0B15 100%)'
                  }}
                  className="absolute inset-0"
                />
                {/* Bottom Folded Triangle Overlapping Wings */}
                <div
                  style={{
                    clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)',
                    background:
                      'linear-gradient(180deg, #B51E30 0%, #891625 45%, #5E0F1B 100%)'
                  }}
                  className="absolute inset-0 drop-shadow-[0_-6px_14px_rgba(0,0,0,0.45)]"
                />

                {/* Champagne-Gold Fold Crease Piping SVG */}
                <svg
                  viewBox="0 0 540 358"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                >
                  <path
                    d="M 2 356 L 270 150 L 538 356"
                    stroke="#D8C7AD"
                    strokeOpacity="0.55"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 2 4 L 270 184 L 538 4"
                    stroke="#D8C7AD"
                    strokeOpacity="0.25"
                    strokeWidth="1.1"
                  />
                  <rect
                    x="1"
                    y="1"
                    width="538"
                    height="356"
                    rx="15"
                    stroke="#D8C7AD"
                    strokeOpacity="0.48"
                    strokeWidth="1.8"
                  />
                </svg>

                {/* Subtle Satin Specular Sheen Across Bottom Envelope Body */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-[#E8DCC6]/[0.08]"
                />
              </div>

              {/* HINGED TOP TRIANGULAR FRONT FLAP + CENTRED WITCH GUARDIAN */}
              <motion.div
                animate={{
                  rotateX: isFlapOpen ? 174 : 0
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.05 : 0.62,
                  ease: [0.22, 1, 0.36, 1]
                }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: isFlapOpen ? 15 : 30
                }}
                className="absolute inset-0 pointer-events-none"
              >
                {/* FLAP FRONT FACE (Visible when closed) */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0"
                >
                  {/* Triangular Flap Paper Geometry */}
                  <div
                    style={{
                      clipPath: 'polygon(0 0, 100% 0, 50% 68%)',
                      background:
                        'linear-gradient(175deg, #D72638 0%, #B31B2D 42%, #7E1C2A 88%, #590E19 100%)'
                    }}
                    className="absolute inset-0 rounded-t-2xl drop-shadow-[0_14px_22px_rgba(0,0,0,0.48)]"
                  >
                    {/* Subtle Glossy Satin Reflection */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(115deg, rgba(255,255,255,0.12) 0%, transparent 45%, rgba(216,199,173,0.12) 100%)'
                      }}
                    />
                  </div>

                  {/* Champagne-Gold Embossed Flap V-Edges */}
                  <svg
                    viewBox="0 0 540 358"
                    fill="none"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full"
                  >
                    <path
                      d="M 2 2 L 270 242 L 538 2"
                      stroke="#E8DCC6"
                      strokeOpacity="0.72"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 16 10 L 270 228 L 524 10"
                      stroke="#D8C7AD"
                      strokeOpacity="0.32"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* ------------------------------------------------------ */}
                  {/* WITCH GUARDIAN — EXACT CENTRE OF FRONT TRIANGULAR FLAP */}
                  {/* Primary Clickable & Keyboard-Accessible Hotspot        */}
                  {/* ------------------------------------------------------ */}
                  {stage === 'sealed' && (
                    <div className="pointer-events-auto absolute left-1/2 top-[39%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                      <button
                        type="button"
                        onClick={handleOpenEnvelope}
                        onMouseEnter={() => setIsWitchHovered(true)}
                        onMouseLeave={() => setIsWitchHovered(false)}
                        aria-label="Click the Witch Guardian to open the Enchanted Letter"
                        className="group relative w-[92px] sm:w-[116px] aspect-[3/4] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8DCC6] rounded-full"
                      >
                        {/* Crimson / Champagne Magical Seal Ring Behind Her */}
                        <motion.span
                          aria-hidden="true"
                          animate={
                            prefersReducedMotion
                              ? { opacity: 0.55 }
                              : {
                                  scale: isWitchHovered ? [1.05, 1.16, 1.05] : [0.95, 1.04, 0.95],
                                  opacity: isWitchHovered ? 0.9 : [0.42, 0.65, 0.42]
                                }
                          }
                          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                          className="pointer-events-none absolute inset-2 rounded-full blur-md"
                          style={{
                            background:
                              'radial-gradient(circle, rgba(232, 220, 198, 0.42) 0%, rgba(201, 35, 54, 0.45) 55%, transparent 78%)'
                          }}
                        />

                        {/* Gentle Floating Preserved Witch Sticker */}
                        <motion.div
                          animate={
                            prefersReducedMotion
                              ? {}
                              : { y: [0, -5, 0], scale: isWitchHovered ? 1.06 : 1 }
                          }
                          transition={{
                            y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                            scale: { duration: 0.25 }
                          }}
                          className="relative w-full h-full flex items-center justify-center"
                        >
                          <img
                            src="/images/mystic-guardian.webp"
                            alt="Mystic Guardian"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain drop-shadow-[0_8px_16px_rgba(11,11,14,0.75)] select-none"
                            draggable={false}
                          />

                          {/* Tiny Magical Sparks Around Her Hands (Stronger on Hover) */}
                          {!prefersReducedMotion &&
                            GUARDIAN_SPARKS.map((sp) => (
                              <motion.span
                                key={sp.id}
                                aria-hidden="true"
                                style={{
                                  left: sp.x,
                                  top: sp.y,
                                  backgroundColor: sp.color,
                                  boxShadow: `0 0 8px ${sp.color}`
                                }}
                                animate={{
                                  x: [0, sp.dx, 0],
                                  y: [0, sp.dy, 0],
                                  opacity: isWitchHovered ? [0.35, 1, 0.35] : [0.1, 0.55, 0.1],
                                  scale: isWitchHovered ? [0.8, 1.3, 0.8] : [0.6, 1, 0.6]
                                }}
                                transition={{
                                  duration: sp.dur,
                                  repeat: Infinity,
                                  delay: sp.delay,
                                  ease: 'easeInOut'
                                }}
                                className="pointer-events-none absolute w-1.5 h-1.5 rounded-full"
                              />
                            ))}
                        </motion.div>
                      </button>
                    </div>
                  )}
                </div>

                {/* FLAP INNER BACK FACE (Champagne Lining Visible When Open) */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateX(180deg)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 68%)',
                    background:
                      'linear-gradient(180deg, #E8DCC6 0%, #D8C7AD 45%, #8B1E2D 100%)'
                  }}
                  className="absolute inset-0 rounded-t-2xl"
                />
              </motion.div>
            </div>

            {/* Realistic Floating Shadow Beneath Envelope */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion || isFormVisible
                  ? { opacity: 0.4 }
                  : { scaleX: [1, 0.92, 1], opacity: [0.42, 0.28, 0.42] }
              }
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto mt-4 w-[78%] h-5 rounded-full blur-md"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(11, 11, 14, 0.55) 0%, rgba(126, 28, 42, 0.2) 55%, transparent 80%)'
              }}
            />
          </motion.div>

          {/* ---------------------------------------------------------- */}
          {/* INSTRUCTION / STATUS BELOW THE ENVELOPE                    */}
          {/* ---------------------------------------------------------- */}
          <div className="mt-5 text-center z-30">
            {stage === 'sealed' && (
              <button
                type="button"
                onClick={handleOpenEnvelope}
                onMouseEnter={() => setIsWitchHovered(true)}
                onMouseLeave={() => setIsWitchHovered(false)}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#1E1E24] border border-[#D8C7AD] dark:border-[#D8C7AD]/35 text-xs font-mono font-bold tracking-[0.2em] text-[#C92336] dark:text-[#E8DCC6] shadow-brand-sm hover:border-[#C92336] transition-colors cursor-pointer uppercase"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" />
                <span>CLICK THE GUARDIAN TO OPEN</span>
              </button>
            )}

            {(stage === 'opening' || stage === 'folding' || stage === 'transmitting') && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E1E24] border border-[#D8C7AD]/40 text-xs font-mono font-bold tracking-[0.2em] text-[#E8DCC6] uppercase shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-[#D72638] animate-pulse" />
                <span>
                  {stage === 'opening'
                    ? 'UNSEALING ENCHANTED LETTER...'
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
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#C92336] dark:text-[#E8DCC6]">
                  <CheckCircle className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                  <span>Your message has been transmitted successfully!</span>
                </div>
                <p className="text-xs text-[#6E6665] dark:text-[#A0A0A8]">
                  Your letter has been sent directly to{' '}
                  <span className="font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8]">
                    {personalProfile.email}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={handleReturnToSealed}
                  className="text-xs font-mono font-bold text-[#C92336] dark:text-[#D8C7AD] hover:underline cursor-pointer pt-1"
                >
                  Compose Another Letter →
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* ============================================================ */}
        {/* SUPPORTING CONNECTION HUB — DISTINCTIVE GEOMETRIC SHAPES     */}
        {/* ============================================================ */}
        <div className="pt-5 border-t border-[#DED6CE] dark:border-[#2A2A34]">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#6E6665] dark:text-[#D8C7AD] uppercase">
              DIRECT CHANNELS // SUPPORTING LINKS
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* 1. Long Capsule — Primary Email + Copy */}
            <div className="flex-1 min-w-[270px] rounded-full p-1.5 pl-4 pr-2 bg-white/90 dark:bg-[#16161B]/90 backdrop-blur-md border border-[#DED6CE] dark:border-[#D8C7AD]/25 hover:border-[#C92336] dark:hover:border-[#D72638] transition-all shadow-brand-sm flex items-center justify-between gap-3 group">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalProfile.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 min-w-0 flex-1"
              >
                <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C92336]/15 to-[#7E1C2A]/15 border border-[#C92336]/30 flex items-center justify-center text-[#C92336] dark:text-[#D72638] shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-mono font-bold tracking-widest text-[#6E6665] dark:text-[#A0A0A8] uppercase">
                    Primary Email
                  </span>
                  <span className="block text-xs sm:text-sm font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] group-hover:text-[#C92336] dark:group-hover:text-[#E8DCC6] truncate transition-colors">
                    {personalProfile.email}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={copyEmailToClipboard}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ECE7E0] dark:bg-[#1E1E24] hover:bg-[#C92336] dark:hover:bg-[#D72638] text-[#201B1C] dark:text-[#E8DCC6] hover:text-white text-xs font-mono font-bold border border-[#DED6CE] dark:border-[#2A2A34] transition-colors shrink-0 cursor-pointer"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <CheckCircle className="w-3.5 h-3.5 text-[#C92336] dark:text-[#E8DCC6]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* 2. Hexagonal-Inspired Tiles — GitHub & LinkedIn */}
            <div className="flex items-center gap-3">
              <a
                href={personalProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  clipPath:
                    'polygon(12px 0%, calc(100% - 12px) 0%, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0% 50%)'
                }}
                className="group relative p-[1.5px] bg-gradient-to-r from-[#D8C7AD]/70 via-[#C92336]/55 to-[#D8C7AD]/70 hover:from-[#C92336] hover:via-[#D8C7AD] hover:to-[#C92336] transition-all shadow-brand-sm"
                title="Visit GitHub Profile"
              >
                <div
                  style={{
                    clipPath:
                      'polygon(12px 0%, calc(100% - 12px) 0%, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0% 50%)'
                  }}
                  className="px-6 py-2.5 bg-white dark:bg-[#16161B] group-hover:bg-[#ECE7E0] dark:group-hover:bg-[#1E1E24] transition-colors flex items-center gap-2.5"
                >
                  <Github className="w-4 h-4 text-[#C92336] dark:text-[#E8DCC6] group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8]">
                    GitHub
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-[#6E6665] dark:text-[#A0A0A8] group-hover:text-[#C92336]" />
                </div>
              </a>

              <a
                href={personalProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  clipPath:
                    'polygon(12px 0%, calc(100% - 12px) 0%, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0% 50%)'
                }}
                className="group relative p-[1.5px] bg-gradient-to-r from-[#D8C7AD]/70 via-[#C92336]/55 to-[#D8C7AD]/70 hover:from-[#C92336] hover:via-[#D8C7AD] hover:to-[#C92336] transition-all shadow-brand-sm"
                title="Visit LinkedIn Profile"
              >
                <div
                  style={{
                    clipPath:
                      'polygon(12px 0%, calc(100% - 12px) 0%, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0% 50%)'
                  }}
                  className="px-6 py-2.5 bg-white dark:bg-[#16161B] group-hover:bg-[#ECE7E0] dark:group-hover:bg-[#1E1E24] transition-colors flex items-center gap-2.5"
                >
                  <Linkedin className="w-4 h-4 text-[#C92336] dark:text-[#E8DCC6] group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8]">
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-[#6E6665] dark:text-[#A0A0A8] group-hover:text-[#C92336]" />
                </div>
              </a>
            </div>

            {/* 3. Angled Document-Style Strip — Curriculum Vitae & Download PDF */}
            <div
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))'
              }}
              className="p-[1.5px] bg-gradient-to-r from-[#D8C7AD]/80 via-[#C92336]/50 to-[#D8C7AD]/80 shadow-brand-sm"
            >
              <div
                style={{
                  clipPath:
                    'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))'
                }}
                className="flex items-center gap-2.5 pl-5 pr-3 py-2 bg-gradient-to-r from-[#ECE7E0] via-white to-[#ECE7E0] dark:from-[#16161B] dark:via-[#1E1E24] dark:to-[#16161B]"
              >
                <div className="pr-2">
                  <span className="block text-xs font-mono font-bold tracking-widest text-[#7E1C2A] dark:text-[#D8C7AD] uppercase">
                    Dossier
                  </span>
                  <span className="block text-xs font-extrabold text-[#201B1C] dark:text-[#F8F8F8]">
                    Resume
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="p-2 rounded-lg bg-white dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] text-[#C92336] dark:text-[#E8DCC6] hover:border-[#C92336] transition-colors cursor-pointer"
                  title="Preview Resume"
                  aria-label="Preview Resume"
                >
                  <FileText className="w-3.5 h-3.5" />
                </button>

                <a
                  href={personalProfile.resumeLink}
                  download="Pratha_Vaibhav_More_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#C92336] to-[#7E1C2A] text-white text-xs font-mono font-bold hover:brightness-110 transition-all"
                  title="Download Resume PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
