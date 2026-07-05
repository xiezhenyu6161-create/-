import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './MagicBento.css';

const MOBILE_BREAKPOINT = 768;

function useDisableAnimations(disableAnimations) {
  const [shouldDisable, setShouldDisable] = useState(disableAnimations);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setShouldDisable(disableAnimations || window.innerWidth <= MOBILE_BREAKPOINT || media.matches);
    };

    update();
    window.addEventListener('resize', update);
    media.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      media.removeEventListener('change', update);
    };
  }, [disableAnimations]);

  return shouldDisable;
}

function createParticle(x, y, glowColor) {
  const particle = document.createElement('span');
  particle.className = 'magic-particle';
  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;
  particle.style.setProperty('--particle-color', glowColor);
  return particle;
}

function MagicCard({
  children,
  className,
  disableAnimations,
  particleCount,
  glowColor,
  enableStars,
  enableTilt,
  enableMagnetism,
  clickEffect
}) {
  const cardRef = useRef(null);
  const particlesRef = useRef([]);
  const timeoutsRef = useRef([]);
  const hoveredRef = useRef(false);
  const magneticTweenRef = useRef(null);

  const clearParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magneticTweenRef.current?.kill();

    particlesRef.current.forEach((particle) => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => particle.remove()
      });
    });
    particlesRef.current = [];
  }, []);

  const showParticles = useCallback(() => {
    const card = cardRef.current;
    if (!card || !hoveredRef.current || !enableStars) return;

    const { width, height } = card.getBoundingClientRect();
    Array.from({ length: particleCount }).forEach((_, index) => {
      const timeout = setTimeout(() => {
        if (!hoveredRef.current || !cardRef.current) return;

        const particle = createParticle(
          Math.random() * width,
          Math.random() * height,
          glowColor
        );
        cardRef.current.appendChild(particle);
        particlesRef.current.push(particle);

        gsap.fromTo(
          particle,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 0.95, duration: 0.3, ease: 'back.out(1.7)' }
        );
        gsap.to(particle, {
          x: (Math.random() - 0.5) * 90,
          y: (Math.random() - 0.5) * 90,
          rotation: Math.random() * 360,
          opacity: 0.28,
          duration: 1.8 + Math.random() * 1.8,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true
        });
      }, index * 70);

      timeoutsRef.current.push(timeout);
    });
  }, [enableStars, glowColor, particleCount]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || disableAnimations) return undefined;

    const handleMouseEnter = () => {
      hoveredRef.current = true;
      showParticles();
    };

    const handleMouseMove = (event) => {
      if (!hoveredRef.current) {
        hoveredRef.current = true;
        showParticles();
      }
      if (!enableTilt && !enableMagnetism) return;

      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const offsetX = x - rect.width / 2;
      const offsetY = y - rect.height / 2;

      magneticTweenRef.current = gsap.to(card, {
        x: enableMagnetism ? offsetX * 0.025 : 0,
        y: enableMagnetism ? offsetY * 0.025 : 0,
        rotateX: enableTilt ? (offsetY / rect.height) * -5 : 0,
        rotateY: enableTilt ? (offsetX / rect.width) * 5 : 0,
        transformPerspective: 1000,
        transformOrigin: 'center',
        duration: 0.22,
        ease: 'power2.out'
      });
    };

    const handleMouseLeave = () => {
      hoveredRef.current = false;
      clearParticles();
      gsap.to(card, {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 0.35,
        ease: 'power2.out'
      });
    };

    const handleClick = (event) => {
      if (!clickEffect) return;

      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const radius = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'magic-ripple';
      ripple.style.left = `${x - radius}px`;
      ripple.style.top = `${y - radius}px`;
      ripple.style.width = `${radius * 2}px`;
      ripple.style.height = `${radius * 2}px`;
      ripple.style.setProperty('--ripple-color', glowColor);
      card.appendChild(ripple);

      gsap.fromTo(
        ripple,
        { scale: 0, opacity: 0.55 },
        {
          scale: 1,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          onComplete: () => ripple.remove()
        }
      );
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
    card.addEventListener('click', handleClick);
    window.addEventListener('scroll', handleMouseLeave, { passive: true });

    return () => {
      hoveredRef.current = false;
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
      card.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleMouseLeave);
      clearParticles();
      gsap.killTweensOf(card);
    };
  }, [
    clearParticles,
    clickEffect,
    disableAnimations,
    enableMagnetism,
    enableTilt,
    glowColor,
    showParticles
  ]);

  return (
    <article
      ref={cardRef}
      className={`${className} magic-bento-card`}
      style={{ '--glow-color': glowColor }}
    >
      {children}
    </article>
  );
}

function Spotlight({
  gridRef,
  disableAnimations,
  enabled,
  spotlightRadius,
  glowColor
}) {
  const spotlightRef = useRef(null);

  useEffect(() => {
    if (disableAnimations || !enabled || !gridRef.current) return undefined;

    const spotlight = document.createElement('div');
    spotlight.className = 'magic-global-spotlight';
    spotlight.style.setProperty('--spotlight-color', glowColor);
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = (event) => {
      const grid = gridRef.current;
      if (!grid || !spotlightRef.current) return;

      const section = grid.closest('.strengths') || grid;
      const sectionRect = section.getBoundingClientRect();
      const inside =
        event.clientX >= sectionRect.left &&
        event.clientX <= sectionRect.right &&
        event.clientY >= sectionRect.top &&
        event.clientY <= sectionRect.bottom;
      const cards = grid.querySelectorAll('.magic-bento-card');

      if (!inside) {
        gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
        cards.forEach((card) => card.style.setProperty('--glow-intensity', '0'));
        return;
      }

      let nearestDistance = Infinity;
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.max(
          0,
          Math.hypot(event.clientX - centerX, event.clientY - centerY) -
            Math.max(rect.width, rect.height) / 2
        );
        nearestDistance = Math.min(nearestDistance, distance);

        const intensity = Math.max(0, 1 - distance / spotlightRadius);
        const relativeX = ((event.clientX - rect.left) / rect.width) * 100;
        const relativeY = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--glow-x', `${relativeX}%`);
        card.style.setProperty('--glow-y', `${relativeY}%`);
        card.style.setProperty('--glow-radius', `${spotlightRadius}px`);
        card.style.setProperty('--glow-intensity', intensity.toString());
      });

      gsap.to(spotlightRef.current, {
        left: event.clientX,
        top: event.clientY,
        opacity: Math.max(0.12, 0.68 * (1 - nearestDistance / spotlightRadius)),
        duration: 0.12,
        ease: 'power2.out'
      });
    };

    const resetSpotlight = () => {
      gridRef.current?.querySelectorAll('.magic-bento-card').forEach((card) => {
        card.style.setProperty('--glow-intensity', '0');
      });
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', resetSpotlight);
    window.addEventListener('scroll', resetSpotlight, { passive: true });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', resetSpotlight);
      window.removeEventListener('scroll', resetSpotlight);
      spotlight.remove();
    };
  }, [disableAnimations, enabled, glowColor, gridRef, spotlightRadius]);

  return null;
}

export default function MagicBento({
  items,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = 340,
  particleCount = 10,
  enableTilt = true,
  glowColor = '118, 199, 231',
  clickEffect = true,
  enableMagnetism = true
}) {
  const gridRef = useRef(null);
  const shouldDisableAnimations = useDisableAnimations(disableAnimations);

  return (
    <>
      <Spotlight
        gridRef={gridRef}
        disableAnimations={shouldDisableAnimations}
        enabled={enableSpotlight}
        spotlightRadius={spotlightRadius}
        glowColor={glowColor}
      />
      <div ref={gridRef} className="strengths__grid magic-bento-grid">
        {items.map((item, index) => (
          <MagicCard
            key={item.number}
            className={`strength-card ${index === 0 || index === 5 ? 'strength-card--wide' : ''} ${
              enableBorderGlow ? 'magic-bento-card--border-glow' : ''
            }`}
            disableAnimations={shouldDisableAnimations}
            particleCount={particleCount}
            glowColor={glowColor}
            enableStars={enableStars}
            enableTilt={enableTilt}
            clickEffect={clickEffect}
            enableMagnetism={enableMagnetism}
          >
            <div className="strength-card__index">{item.number}</div>
            <div className="strength-card__copy">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
            <div className="strength-card__meta">{item.meta}</div>
          </MagicCard>
        ))}
      </div>
    </>
  );
}
