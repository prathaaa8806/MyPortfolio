import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  'input',
  'textarea',
  'select',
  'label',
  '[tabindex]:not([tabindex="-1"])',
  '[data-cursor="interactive"]',
  '.cursor-pointer',
  '.cursor-grab'
].join(', ');

const TRAIL_SPECS = [
  { size: 4.5, ease: 0.34, color: '#FF263F', maxOpacity: 0.65 },
  { size: 3.8, ease: 0.27, color: '#C92336', maxOpacity: 0.55 },
  { size: 3.2, ease: 0.21, color: '#D8C7AD', maxOpacity: 0.45 },
  { size: 2.8, ease: 0.16, color: '#C92336', maxOpacity: 0.38 },
  { size: 2.2, ease: 0.12, color: '#7E1C2A', maxOpacity: 0.32 }
];

/**
 * Crimson Arc Reactor Mouse-Follower Cursor
 * - Precise glowing crimson core dot (#FF263F)
 * - Smoothly trailing holographic outer ring (rgba(201, 35, 54, 0.35)) + subtle radial glow
 * - Subtle delayed crimson/champagne magical trailing motes
 * - Interactive hover dilation & click energy ripple
 * - Automatically disabled on touch devices and prefers-reduced-motion
 */
export default function CrimsonCursor() {
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const ringInnerRef = useRef(null);
  const rippleLayerRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const finePointerMQ = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

    const shouldEnable = () => finePointerMQ.matches && !reducedMotionMQ.matches;

    let isEnabled = shouldEnable();
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let rafId = null;

    // Target pointer coordinates, interpolated ring, and chained magical trail motes
    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100, scale: 1 };
    const trail = TRAIL_SPECS.map(() => ({ x: -100, y: -100 }));

    const setCursorActiveClass = (active) => {
      if (active) {
        document.documentElement.classList.add('crimson-cursor-active');
      } else {
        document.documentElement.classList.remove('crimson-cursor-active');
      }
    };

    const setVisibility = (visible) => {
      isVisible = visible;
      if (rootRef.current) {
        rootRef.current.style.opacity = visible ? '1' : '0';
      }
    };

    const applyRingVisualState = () => {
      if (!ringInnerRef.current) return;
      const el = ringInnerRef.current;
      if (isPressed) {
        el.style.borderColor = 'rgba(255, 38, 63, 0.85)';
        el.style.boxShadow =
          '0 0 14px rgba(201, 35, 54, 0.42), inset 0 0 10px rgba(126, 28, 42, 0.32)';
      } else if (isHovering) {
        el.style.borderColor = 'rgba(255, 38, 63, 0.65)';
        el.style.boxShadow =
          '0 0 18px rgba(201, 35, 54, 0.36), inset 0 0 12px rgba(201, 35, 54, 0.22)';
      } else {
        el.style.borderColor = 'rgba(201, 35, 54, 0.35)';
        el.style.boxShadow =
          '0 0 14px rgba(201, 35, 54, 0.22), inset 0 0 8px rgba(126, 28, 42, 0.16)';
      }
    };

    const spawnRipple = (x, y) => {
      const layer = rippleLayerRef.current;
      if (!layer || !isEnabled) return;

      const ripple = document.createElement('span');
      ripple.style.position = 'fixed';
      ripple.style.left = '0';
      ripple.style.top = '0';
      ripple.style.width = '18px';
      ripple.style.height = '18px';
      ripple.style.borderRadius = '9999px';
      ripple.style.border = '1.5px solid rgba(255, 38, 63, 0.85)';
      ripple.style.boxShadow =
        '0 0 12px rgba(201, 35, 54, 0.55), inset 0 0 6px rgba(126, 28, 42, 0.35)';
      ripple.style.pointerEvents = 'none';
      ripple.style.willChange = 'transform, opacity';
      ripple.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(0.55)`;

      layer.appendChild(ripple);

      if (typeof ripple.animate === 'function') {
        const anim = ripple.animate(
          [
            {
              transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(0.55)`,
              opacity: 0.78
            },
            {
              transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(2.65)`,
              opacity: 0
            }
          ],
          {
            duration: 480,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'forwards'
          }
        );
        anim.onfinish = () => ripple.remove();
      } else {
        setTimeout(() => ripple.remove(), 480);
      }
    };

    const animate = () => {
      if (!isEnabled) {
        rafId = null;
        return;
      }

      // Smooth interpolation for trailing outer ring & hover/press scale
      const posEase = 0.16;
      const scaleEase = 0.18;
      const dx = target.x - ring.x;
      const dy = target.y - ring.y;
      const targetScale = isPressed ? 0.84 : isHovering ? 1.38 : 1;
      const ds = targetScale - ring.scale;

      ring.x += dx * posEase;
      ring.y += dy * posEase;
      ring.scale += ds * scaleEase;

      if (dotRef.current) {
        const dotScale = isPressed ? 0.8 : isHovering ? 1.18 : 1;
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${ring.scale})`;
      }

      // Chained magical trailing particles (fading smoothly as they catch up)
      let trailActive = false;
      for (let i = 0; i < TRAIL_SPECS.length; i += 1) {
        const spec = TRAIL_SPECS[i];
        const leader = i === 0 ? target : trail[i - 1];
        const node = trail[i];
        const tdx = leader.x - node.x;
        const tdy = leader.y - node.y;
        node.x += tdx * spec.ease;
        node.y += tdy * spec.ease;

        const dist = Math.hypot(target.x - node.x, target.y - node.y);
        if (Math.abs(tdx) > 0.08 || Math.abs(tdy) > 0.08) {
          trailActive = true;
        }

        const el = trailRefs.current[i];
        if (el) {
          const velocityFade = Math.min(1, dist / 28);
          const hoverBoost = isHovering ? 1.2 : 1;
          el.style.transform = `translate3d(${node.x}px, ${node.y}px, 0) translate(-50%, -50%) scale(${0.75 + velocityFade * 0.45})`;
          el.style.opacity = String(Math.min(0.85, spec.maxOpacity * velocityFade * hoverBoost));
        }
      }

      // Auto-pause rAF when interpolated ring, scale, & trail motes settle cleanly
      if (!trailActive && Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05 && Math.abs(ds) < 0.002) {
        ring.x = target.x;
        ring.y = target.y;
        ring.scale = targetScale;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${ring.scale})`;
        }
        for (let i = 0; i < TRAIL_SPECS.length; i += 1) {
          trail[i].x = target.x;
          trail[i].y = target.y;
          const el = trailRefs.current[i];
          if (el) el.style.opacity = '0';
        }
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (rafId === null && isEnabled) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleMouseMove = (e) => {
      if (!isEnabled) return;

      const firstReveal = !isVisible;
      target.x = e.clientX;
      target.y = e.clientY;

      if (firstReveal) {
        // Snap ring & trail immediately on first entry so nothing flies in from (-100, -100)
        ring.x = e.clientX;
        ring.y = e.clientY;
        for (let i = 0; i < trail.length; i += 1) {
          trail[i].x = e.clientX;
          trail[i].y = e.clientY;
        }
        setVisibility(true);
        setCursorActiveClass(true);
      }

      startLoop();
    };

    const handleMouseOver = (e) => {
      if (!isEnabled) return;
      const hit = e.target && typeof e.target.closest === 'function'
        ? e.target.closest(INTERACTIVE_SELECTOR)
        : null;
      const nextHover = Boolean(hit);
      if (nextHover !== isHovering) {
        isHovering = nextHover;
        applyRingVisualState();
        startLoop();
      }
    };

    const handleMouseDown = (e) => {
      if (!isEnabled || e.button !== 0) return;
      isPressed = true;
      target.x = e.clientX;
      target.y = e.clientY;
      applyRingVisualState();
      spawnRipple(e.clientX, e.clientY);
      startLoop();
    };

    const handleMouseUp = () => {
      if (!isEnabled) return;
      isPressed = false;
      applyRingVisualState();
      startLoop();
    };

    const handleMouseLeaveWindow = () => {
      setVisibility(false);
      setCursorActiveClass(false);
      isHovering = false;
      isPressed = false;
      applyRingVisualState();
    };

    const handleTouchStart = () => {
      // Immediately disable on real touch interaction
      isEnabled = false;
      setVisibility(false);
      setCursorActiveClass(false);
      stopLoop();
    };

    const handleCapabilityChange = () => {
      isEnabled = shouldEnable();
      if (!isEnabled) {
        setVisibility(false);
        setCursorActiveClass(false);
        stopLoop();
      }
    };

    if (isEnabled) {
      applyRingVisualState();
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    window.addEventListener('blur', handleMouseLeaveWindow);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    if (finePointerMQ.addEventListener) {
      finePointerMQ.addEventListener('change', handleCapabilityChange);
      reducedMotionMQ.addEventListener('change', handleCapabilityChange);
    }

    return () => {
      stopLoop();
      setCursorActiveClass(false);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      window.removeEventListener('blur', handleMouseLeaveWindow);
      window.removeEventListener('touchstart', handleTouchStart);

      if (finePointerMQ.removeEventListener) {
        finePointerMQ.removeEventListener('change', handleCapabilityChange);
        reducedMotionMQ.removeEventListener('change', handleCapabilityChange);
      }
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-none select-none opacity-0 transition-opacity duration-200"
    >
      {/* Click Energy Ripples Layer */}
      <div ref={rippleLayerRef} className="fixed inset-0 pointer-events-none" />

      {/* Subtle Magical Trailing Particle Motes */}
      {TRAIL_SPECS.map((spec, idx) => (
        <span
          key={idx}
          ref={(el) => {
            trailRefs.current[idx] = el;
          }}
          className="fixed left-0 top-0 rounded-full pointer-events-none will-change-transform opacity-0"
          style={{
            width: spec.size,
            height: spec.size,
            backgroundColor: spec.color,
            boxShadow: `0 0 8px ${spec.color}`,
            transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)'
          }}
        />
      ))}

      {/* Trailing Outer Holographic Ring + Soft Radial Crimson Glow */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 pointer-events-none will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      >
        <div
          className="relative flex items-center justify-center w-9 h-9 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(201, 35, 54, 0.16) 0%, rgba(126, 28, 42, 0.08) 46%, transparent 72%)'
          }}
        >
          {/* Thin Outer Ring */}
          <div
            ref={ringInnerRef}
            className="w-8 h-8 rounded-full transition-[border-color,box-shadow] duration-200 flex items-center justify-center"
            style={{
              border: '1.25px solid rgba(201, 35, 54, 0.35)',
              boxShadow:
                '0 0 14px rgba(201, 35, 54, 0.22), inset 0 0 8px rgba(126, 28, 42, 0.16)'
            }}
          >
            {/* Subtle Arc Reactor Inner Hairline Ring */}
            <div
              className="w-5 h-5 rounded-full border border-dashed"
              style={{ borderColor: 'rgba(255, 38, 63, 0.22)' }}
            />
          </div>
        </div>
      </div>

      {/* Precision Crimson Energy Core Dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 pointer-events-none will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      >
        <div
          className="w-[7px] h-[7px] rounded-full flex items-center justify-center"
          style={{
            backgroundColor: '#FF263F',
            boxShadow:
              '0 0 8px 1.5px rgba(255, 38, 63, 0.9), 0 0 18px 3px rgba(201, 35, 54, 0.45), 0 0 28px 5px rgba(126, 28, 42, 0.22)'
          }}
        >
          <span className="w-[2.5px] h-[2.5px] rounded-full bg-[#FFE6E9]" />
        </div>
      </div>
    </div>
  );
}
