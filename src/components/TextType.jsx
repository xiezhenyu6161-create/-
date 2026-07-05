import { createElement, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './TextType.css';

export default function TextType({
  text,
  as: Component = 'div',
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  loop = true,
  className = '',
  showCursor = true,
  hideCursorOnComplete = false,
  hideCursorWhileTyping = false,
  cursorCharacter = '|',
  cursorClassName = '',
  cursorBlinkDuration = 0.5,
  textColors = [],
  variableSpeed,
  onSentenceComplete,
  startOnVisible = false,
  reverseMode = false,
  ...props
}) {
  const textArray = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);
  const [displayedText, setDisplayedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(!startOnVisible);
  const [reducedMotion, setReducedMotion] = useState(false);
  const cursorRef = useRef(null);
  const containerRef = useRef(null);
  const currentText = textArray[currentTextIndex] || '';
  const isTypingComplete =
    !loop &&
    currentTextIndex === textArray.length - 1 &&
    currentCharIndex >= currentText.length &&
    displayedText.length >= currentText.length &&
    !isDeleting;
  const shouldRenderCursor =
    showCursor && !reducedMotion && !(hideCursorOnComplete && isTypingComplete);

  const getTypingSpeed = useCallback(() => {
    if (!variableSpeed) return typingSpeed;
    return Math.random() * (variableSpeed.max - variableSpeed.min) + variableSpeed.min;
  }, [typingSpeed, variableSpeed]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!startOnVisible || !containerRef.current) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [startOnVisible]);

  useEffect(() => {
    if (!shouldRenderCursor || !cursorRef.current) return undefined;

    gsap.set(cursorRef.current, { opacity: 1 });
    const tween = gsap.to(cursorRef.current, {
      opacity: 0,
      duration: cursorBlinkDuration,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut'
    });
    return () => tween.kill();
  }, [cursorBlinkDuration, shouldRenderCursor]);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayedText(textArray[0] || '');
      setCurrentCharIndex((textArray[0] || '').length);
    }
  }, [reducedMotion, textArray]);

  useEffect(() => {
    if (!isVisible || reducedMotion) return undefined;

    let timeout;
    const currentText = textArray[currentTextIndex] || '';
    const processedText = reverseMode
      ? currentText.split('').reverse().join('')
      : currentText;

    const run = () => {
      if (isDeleting) {
        if (displayedText === '') {
          setIsDeleting(false);
          if (currentTextIndex === textArray.length - 1 && !loop) return;
          onSentenceComplete?.(textArray[currentTextIndex], currentTextIndex);
          setCurrentTextIndex((index) => (index + 1) % textArray.length);
          setCurrentCharIndex(0);
        } else {
          timeout = setTimeout(() => {
            setDisplayedText((value) => value.slice(0, -1));
          }, deletingSpeed);
        }
        return;
      }

      if (currentCharIndex < processedText.length) {
        timeout = setTimeout(() => {
          setDisplayedText((value) => value + processedText[currentCharIndex]);
          setCurrentCharIndex((index) => index + 1);
        }, getTypingSpeed());
      } else if (loop || currentTextIndex < textArray.length - 1) {
        timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
      }
    };

    timeout = setTimeout(
      run,
      currentCharIndex === 0 && !isDeleting && displayedText === '' ? initialDelay : 0
    );

    return () => clearTimeout(timeout);
  }, [
    currentCharIndex,
    currentTextIndex,
    deletingSpeed,
    displayedText,
    getTypingSpeed,
    initialDelay,
    isDeleting,
    isVisible,
    loop,
    onSentenceComplete,
    pauseDuration,
    reducedMotion,
    reverseMode,
    textArray
  ]);

  const shouldHideCursor =
    hideCursorWhileTyping && (currentCharIndex < currentText.length || isDeleting);
  const textColor = textColors.length
    ? textColors[currentTextIndex % textColors.length]
    : 'inherit';

  return createElement(
    Component,
    {
      ref: containerRef,
      className: `text-type ${className}`,
      ...props
    },
    <span className="text-type__content" style={{ color: textColor }}>
      {displayedText}
    </span>,
    shouldRenderCursor && (
      <span
        ref={cursorRef}
        className={`text-type__cursor ${cursorClassName} ${
          shouldHideCursor ? 'text-type__cursor--hidden' : ''
        }`}
      >
        {cursorCharacter}
      </span>
    )
  );
}
