"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";
import type { EventPromoModalData } from "@/types/home";

interface EventPromoModalProps {
  data: EventPromoModalData;
}

const STORAGE_KEY = "ix_expo_2026_dismissed";
const OPEN_DELAY_MS = 1200;

type ModalView = "details" | "form" | "confirmed";

export function EventPromoModal({ data }: EventPromoModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasBeenDismissed, setHasBeenDismissed] = useState(false);
  const [view, setView] = useState<ModalView>("details");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const titleId = useId();
  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();

  // Auto-open once per browser tab session after a short entrance delay
  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      dismissed = false;
    }

    if (dismissed) {
      const frame = window.requestAnimationFrame(() =>
        setHasBeenDismissed(true)
      );
      return () => window.cancelAnimationFrame(frame);
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, OPEN_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  const handleDismiss = useCallback(() => {
    setIsOpen(false);
    setHasBeenDismissed(true);
    setView("details");
    setError(null);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  // Lock body scroll and close on Escape while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleDismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleDismiss]);

  const handleReopen = () => {
    setView("details");
    setError(null);
    setIsOpen(true);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (trimmedPhone.replace(/\D/g, "").length < 8) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setView("confirmed");
  };

  return (
    <>
      {/* Subtle floating trigger after dismissal so visitors can re-open anytime */}
      {!isOpen && hasBeenDismissed && (
        <button
          type="button"
          onClick={handleReopen}
          aria-label="Open Property Expo 2026 event details"
          className="btn-glow fixed bottom-4 right-4 z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-brand-accent px-4 py-2 text-[12px] font-semibold tracking-wide text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:bottom-6 sm:right-6 sm:text-[13px]"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_#fff]"
          />
          <span>Property Expo 2026</span>
        </button>
      )}

      {isOpen && (
        <div
          className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-[2px] sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) handleDismiss();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="modal-card-enter relative flex max-h-[92svh] w-full max-w-[680px] flex-col overflow-hidden rounded-[12px] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
          >
            <div className="overflow-y-auto">
              {/* Top Hero Banner */}
              <div className="relative min-h-[210px] w-full overflow-hidden bg-[#070713] sm:min-h-[250px]">
                <Image
                  src={data.bannerImageSrc}
                  alt={data.bannerImageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 680px"
                  className="object-cover object-right"
                />
                {/* Dark left-to-right gradient matching Event Page -x.jpg */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, rgba(6,7,18,0.96) 0%, rgba(6,7,18,0.88) 38%, rgba(6,7,18,0.22) 72%, rgba(6,7,18,0.08) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black/25 sm:hidden"
                />

                {/* Top-right circular close button (44x44px touch target) */}
                <button
                  type="button"
                  onClick={handleDismiss}
                  aria-label="Close event announcement"
                  className="absolute right-1.5 top-1.5 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111] shadow-md transition-transform hover:scale-105">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </span>
                </button>

                {/* Banner Copy */}
                <div className="relative z-10 flex max-w-[300px] flex-col justify-center px-5 py-7 sm:max-w-[330px] sm:px-7 sm:py-9">
                  <p className="text-[12px] font-semibold leading-none text-brand-accent sm:text-[13px]">
                    {data.brandLabel}
                  </p>
                  <h2
                    id={titleId}
                    className="mt-2 font-sans text-[30px] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] sm:text-[36px]"
                  >
                    <span className="block text-white">{data.titleLine1}</span>
                    <span className="block text-brand-accent">
                      {data.titleLine2}
                    </span>
                  </h2>
                  <p className="mt-3 text-[12.5px] font-normal leading-[1.45] text-white/90 sm:mt-4 sm:text-[13.5px]">
                    {data.description}
                  </p>
                </div>
              </div>

              {/* Bottom White Details / Registration Form / Confirmation */}
              {view === "details" && (
                <div className="grid grid-cols-1 gap-6 px-5 py-6 sm:grid-cols-[1.18fr_0.82fr] sm:items-center sm:gap-8 sm:px-7 sm:py-7">
                  {/* Left: Date / Time / Venue */}
                  <ul className="flex flex-col gap-4 sm:gap-5">
                    <li className="flex items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-black"
                      >
                        <svg
                          width="26"
                          height="26"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v8h14v-8zM7 12h3v3H7v-3zm5 0h3v3h-3v-3z" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-[14px] font-semibold leading-snug text-[#111] sm:text-[15px]">
                          {data.date}
                        </p>
                        <p className="text-[12px] font-normal text-[#5a5a5a]">
                          {data.day}
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-black"
                      >
                        <svg
                          width="26"
                          height="26"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.41 3.3 1.9-.75 1.3L11.5 13V7h1.5v5.41z" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-[14px] font-semibold leading-snug text-[#111] sm:text-[15px]">
                          {data.time}
                        </p>
                        <p className="text-[12px] font-normal text-[#5a5a5a]">
                          {data.timezone}
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-black"
                      >
                        <svg
                          width="26"
                          height="26"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-[14px] font-semibold leading-snug text-[#111] sm:text-[15px]">
                          {data.city}
                        </p>
                        <p className="text-[12px] font-normal leading-[1.45] text-[#5a5a5a]">
                          {data.address}
                        </p>
                      </div>
                    </li>
                  </ul>

                  {/* Right: Stacked Action Buttons */}
                  <div className="flex flex-col gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setView("form");
                      }}
                      className="btn-glow inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[5px] bg-brand-accent px-5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                    >
                      {data.primaryCtaLabel}
                    </button>

                    <button
                      type="button"
                      onClick={handleDismiss}
                      className="btn-glow-dark inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[5px] bg-[#7f7f7f] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#666666] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                    >
                      {data.secondaryCtaLabel}
                    </button>
                  </div>
                </div>
              )}

              {view === "form" && (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4 px-5 py-6 sm:px-7 sm:py-7"
                  noValidate
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-[17px] font-semibold text-[#111]">
                        Reserve Your Free Pass
                      </h3>
                      <p className="text-[12px] text-[#5a5a5a]">
                        {data.date} · {data.time} ({data.timezone}) ·{" "}
                        {data.city}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setView("details");
                      }}
                      className="inline-flex min-h-[44px] cursor-pointer items-center px-2 text-[13px] font-medium text-[#5a5a5a] transition-colors hover:text-[#111]"
                    >
                      ← Back
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex flex-col gap-1 sm:col-span-2">
                      <label
                        htmlFor={nameId}
                        className="text-[12px] font-medium text-[#32353b]"
                      >
                        Full Name
                      </label>
                      <input
                        id={nameId}
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="min-h-[44px] rounded-[5px] border border-[#d9d9d9] px-3 text-[16px] text-[#111] outline-none transition-colors focus:border-brand-accent sm:text-[14px]"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={phoneId}
                        className="text-[12px] font-medium text-[#32353b]"
                      >
                        Phone Number
                      </label>
                      <input
                        id={phoneId}
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98800 00000"
                        className="min-h-[44px] rounded-[5px] border border-[#d9d9d9] px-3 text-[16px] text-[#111] outline-none transition-colors focus:border-brand-accent sm:text-[14px]"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={emailId}
                        className="text-[12px] font-medium text-[#32353b]"
                      >
                        Email Address
                      </label>
                      <input
                        id={emailId}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="min-h-[44px] rounded-[5px] border border-[#d9d9d9] px-3 text-[16px] text-[#111] outline-none transition-colors focus:border-brand-accent sm:text-[14px]"
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-[12.5px] font-medium text-brand-accent"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      className="btn-glow inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center rounded-[5px] bg-brand-accent px-5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                    >
                      Confirm Registration
                    </button>
                    <button
                      type="button"
                      onClick={handleDismiss}
                      className="btn-glow-outline inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[5px] border border-[#d9d9d9] bg-white px-5 text-[14px] font-medium text-[#32353b] transition-colors hover:border-[#111]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {view === "confirmed" && (
                <div className="flex flex-col items-center gap-3 px-5 py-7 text-center sm:px-7 sm:py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e6f7ec] text-[#198838]">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="text-[19px] font-semibold text-[#111]">
                    You&apos;re Registered, {fullName.trim()}!
                  </h3>
                  <p className="max-w-[440px] text-[13px] leading-relaxed text-[#5a5a5a]">
                    Your pass request for{" "}
                    <strong className="text-[#111]">
                      {data.titleLine1} {data.titleLine2}
                    </strong>{" "}
                    on {data.date} ({data.time} {data.timezone}) at {data.city}{" "}
                    has been captured locally for preview.
                  </p>
                  <button
                    type="button"
                    onClick={handleDismiss}
                    className="btn-glow mt-2 inline-flex min-h-[46px] min-w-[160px] cursor-pointer items-center justify-center rounded-[5px] bg-brand-accent px-6 text-[14px] font-semibold text-white transition-colors hover:bg-brand-accent-hover"
                  >
                    Back to Homepage
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
