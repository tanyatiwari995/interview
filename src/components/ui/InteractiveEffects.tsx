"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_CARD_SELECTOR = "[data-interactive-card]";
const GLOW_BUTTON_SELECTOR =
  ".btn-glow, .btn-glow-white, .btn-glow-dark, .btn-glow-outline";
const REVEAL_SELECTOR = "[data-reveal]";

/**
 * Mounted inside the `<Suspense>`-wrapped `HomePageContent` so `useEffect`
 * runs strictly AFTER the entire homepage DOM has completed React hydration.
 * Hero parallax CSS variables are written to `document.documentElement` so
 * no inline `style` attributes are ever mutated on React-owned hero nodes.
 */
export function InteractiveEffects() {
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    let prefersReducedMotion = reducedMotionQuery.matches;
    const hasFinePointer = finePointerQuery.matches;

    const revealElement = (el: Element) => {
      el.setAttribute("data-revealed", "true");
    };

    const revealAllImmediately = () => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach(revealElement);
    };

    const applyReducedMotionState = () => {
      revealAllImmediately();
      root.style.setProperty("--journey-progress", "1");
      root.style.setProperty("--journey-tip-opacity", "0");
      root.style.setProperty("--page-progress", "0");
      root.style.setProperty("--hero-scroll-y", "0px");
      root.style.setProperty("--hero-scroll-z", "0px");
      root.style.setProperty("--hero-fg-scroll-y", "0px");
      document
        .querySelectorAll("[data-journey-dot]")
        .forEach((dot) => dot.setAttribute("data-dot-active", "true"));
    };

    if (prefersReducedMotion) {
      applyReducedMotionState();
      return;
    }

    // Enable progressive-enhancement reveal styles only after hydration
    // so SSR HTML remains 100% visible if JS is slow or unavailable.
    root.classList.add("fx-ready");

    // ─── Scroll-Linked 3D Depth, Page Progress & Buying Journey Timeline ───
    let scrollRafId: number | null = null;

    const updateScrollEffects = () => {
      scrollRafId = null;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );

      // Overall top 3D scroll progress hairline
      const pageProgress = Math.min(1, Math.max(0, scrollY / maxScroll));
      root.style.setProperty("--page-progress", pageProgress.toFixed(4));

      // Hero 3D scroll parallax (scaled softly on compact viewports)
      const isCompact = window.innerWidth < 768 || window.innerHeight < 500;
      const heroClamped = Math.min(scrollY, isCompact ? 600 : 1200);
      const heroFactor = isCompact ? 0.55 : 1;
      root.style.setProperty(
        "--hero-scroll-y",
        `${(heroClamped * 0.22 * heroFactor).toFixed(1)}px`
      );
      root.style.setProperty(
        "--hero-scroll-z",
        `${(-heroClamped * 0.08 * heroFactor).toFixed(1)}px`
      );
      root.style.setProperty(
        "--hero-fg-scroll-y",
        `${(-heroClamped * 0.06 * heroFactor).toFixed(1)}px`
      );

      // Continuous 3D depth parallax for visible [data-depth] media/panels
      const vh = Math.max(window.innerHeight, 1);
      document.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -160 || rect.top > vh + 160) return;
        const center = rect.top + rect.height * 0.5;
        const normalized = Math.max(
          -1,
          Math.min(1, (center - vh * 0.5) / (vh * 0.75))
        );
        el.style.setProperty("--depth-p", normalized.toFixed(3));
      });

      // Buying Journey timeline line draw
      const track = document.querySelector<HTMLElement>("[data-journey-track]");
      if (!track) return;

      const rect = track.getBoundingClientRect();
      if (rect.height <= 0) return;

      // Start drawing when the track enters 64% down the viewport,
      // finish smoothly when the bottom reaches 64% down the viewport.
      const anchor = vh * 0.64;
      const raw = (anchor - rect.top) / rect.height;
      const progress = Math.min(1, Math.max(0, raw));

      root.style.setProperty("--journey-progress", progress.toFixed(4));
      root.style.setProperty(
        "--journey-tip-opacity",
        progress > 0.01 && progress < 0.995 ? "1" : "0"
      );

      const tipY = rect.top + rect.height * progress;
      document
        .querySelectorAll<HTMLElement>("[data-journey-dot]")
        .forEach((dot) => {
          const dotRect = dot.getBoundingClientRect();
          const dotCenterY = dotRect.top + dotRect.height * 0.5;
          if (progress > 0.01 && tipY >= dotCenterY - 2) {
            dot.setAttribute("data-dot-active", "true");
          } else {
            dot.removeAttribute("data-dot-active");
          }
        });
    };

    const scheduleScrollUpdate = () => {
      if (scrollRafId === null) {
        scrollRafId = window.requestAnimationFrame(updateScrollEffects);
      }
    };

    updateScrollEffects();

    // ─── Scroll Reveal Engine (IntersectionObserver) ───
    const checkAndRevealVisible = (el: Element) => {
      const rect = el.getBoundingClientRect();
      if (rect.height === 0 && rect.width === 0) return false;
      if (rect.top < window.innerHeight * 0.94) {
        revealElement(el);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    const targets = document.querySelectorAll(REVEAL_SELECTOR);
    targets.forEach((el) => {
      if (el.getAttribute("data-revealed") === "true") return;
      if (!checkAndRevealVisible(el)) {
        observer.observe(el);
      }
    });

    // Safety net for fast programmatic scrolls or anchor jumps
    const handleScrollCheck = () => {
      scheduleScrollUpdate();
      document
        .querySelectorAll(`${REVEAL_SELECTOR}:not([data-revealed="true"])`)
        .forEach((el) => {
          if (checkAndRevealVisible(el)) {
            observer.unobserve(el);
          }
        });
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        applyReducedMotionState();
      } else {
        scheduleScrollUpdate();
      }
    };

    window.addEventListener("scroll", handleScrollCheck, { passive: true });
    window.addEventListener("resize", handleScrollCheck, { passive: true });
    window.addEventListener("orientationchange", handleScrollCheck, {
      passive: true,
    });
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    // Touch tap feedback so hover-style card glow/sheen also responds to taps
    let tappedCard: HTMLElement | null = null;
    const clearTappedCard = () => {
      if (!tappedCard) return;
      tappedCard.removeAttribute("data-hovering");
      tappedCard = null;
    };

    const handleTouchTap = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return;
      const target = event.target;
      if (!(target instanceof Element)) {
        clearTappedCard();
        return;
      }
      const card = target.closest<HTMLElement>(INTERACTIVE_CARD_SELECTOR);
      if (card && card !== tappedCard) {
        clearTappedCard();
        const rect = card.getBoundingClientRect();
        const px =
          rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0.5;
        const py =
          rect.height > 0 ? (event.clientY - rect.top) / rect.height : 0.5;
        card.setAttribute("data-hovering", "true");
        card.style.setProperty("--spot-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--spot-y", `${(py * 100).toFixed(1)}%`);
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
        tappedCard = card;
      } else if (!card) {
        clearTappedCard();
      }
    };

    // ─── Mouse Interactivity (Cursor Aura, Hero Parallax, Card Tilt, Button Glow) ───
    if (!hasFinePointer) {
      document.addEventListener("pointerdown", handleTouchTap, {
        passive: true,
      });
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", handleScrollCheck);
        window.removeEventListener("resize", handleScrollCheck);
        window.removeEventListener("orientationchange", handleScrollCheck);
        reducedMotionQuery.removeEventListener(
          "change",
          handleReducedMotionChange
        );
        document.removeEventListener("pointerdown", handleTouchTap);
        clearTappedCard();
        if (scrollRafId !== null) {
          window.cancelAnimationFrame(scrollRafId);
        }
      };
    }

    const aura = auraRef.current;
    let rafId: number | null = null;
    let pointerActive = false;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let currentX = targetX;
    let currentY = targetY;

    let targetPx = 0;
    let targetPy = 0;
    let currentPx = 0;
    let currentPy = 0;

    let activeCard: HTMLElement | null = null;

    const clearCardHover = (card: HTMLElement | null) => {
      if (!card) return;
      card.removeAttribute("data-hovering");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      currentPx += (targetPx - currentPx) * 0.08;
      currentPy += (targetPy - currentPy) * 0.08;

      if (aura) {
        aura.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      // Inherited by [data-hero-parallax] via CSS without mutating its inline style
      root.style.setProperty("--hero-px", `${currentPx.toFixed(2)}px`);
      root.style.setProperty("--hero-py", `${currentPy.toFixed(2)}px`);

      const stillMoving =
        Math.abs(targetX - currentX) > 0.25 ||
        Math.abs(targetY - currentY) > 0.25 ||
        Math.abs(targetPx - currentPx) > 0.05 ||
        Math.abs(targetPy - currentPy) > 0.05;

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!pointerActive && aura) {
        pointerActive = true;
        currentX = targetX;
        currentY = targetY;
        aura.style.opacity = "1";
      }

      // Subtle hero parallax opposite to cursor movement
      const normX = event.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const normY = event.clientY / Math.max(window.innerHeight, 1) - 0.5;
      targetPx = -normX * 26;
      targetPy = -normY * 18;

      scheduleTick();

      const target = event.target;
      if (!(target instanceof Element)) return;

      // Update interactive card 3D tilt + spotlight sheen
      const card = target.closest<HTMLElement>(INTERACTIVE_CARD_SELECTOR);
      if (card !== activeCard) {
        clearCardHover(activeCard);
        activeCard = card;
      }
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const px = rect.width > 0 ? x / rect.width : 0.5;
        const py = rect.height > 0 ? y / rect.height : 0.5;
        const tiltY = (px - 0.5) * 10;
        const tiltX = (0.5 - py) * 8;

        card.setAttribute("data-hovering", "true");
        card.style.setProperty("--spot-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--spot-y", `${(py * 100).toFixed(1)}%`);
        card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      }

      // Update cursor-follow radial highlight inside glowing buttons
      const button = target.closest<HTMLElement>(GLOW_BUTTON_SELECTOR);
      if (button) {
        const rect = button.getBoundingClientRect();
        const bx =
          rect.width > 0
            ? ((event.clientX - rect.left) / rect.width) * 100
            : 50;
        const by =
          rect.height > 0
            ? ((event.clientY - rect.top) / rect.height) * 100
            : 50;
        button.style.setProperty("--btn-mx", `${bx.toFixed(1)}%`);
        button.style.setProperty("--btn-my", `${by.toFixed(1)}%`);
      }
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      if (aura) {
        aura.style.opacity = "0";
      }
      targetPx = 0;
      targetPy = 0;
      clearCardHover(activeCard);
      activeCard = null;
      scheduleTick();
    };

    document.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerdown", handleTouchTap, { passive: true });
    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollCheck);
      window.removeEventListener("resize", handleScrollCheck);
      window.removeEventListener("orientationchange", handleScrollCheck);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerdown", handleTouchTap);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );
      clearCardHover(activeCard);
      clearTappedCard();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (scrollRafId !== null) {
        window.cancelAnimationFrame(scrollRafId);
      }
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="scroll-depth-bar" />
      <div
        ref={auraRef}
        aria-hidden="true"
        className="cursor-aura pointer-events-none fixed left-0 top-0 z-50"
      />
    </>
  );
}
