"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { PROFILE } from "../../../data/profile";

export default function ResumeAccessModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen && dialog && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog?.open) {
      dialog.close();
    }
  }, [isOpen]);

  function openModal() {
    setPassword("");
    setError("");
    setUnlocked(false);
    setShowPassword(false);
    setIsOpen(true);
  }

  function closeModal() {
    if (loading) return;

    setIsOpen(false);
    setPassword("");
    setError("");
    setShowPassword(false);
    setUnlocked(false);
  }

  async function unlockResume(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!password || loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/resume/unlock", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        credentials: "same-origin",

        body: JSON.stringify({
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(
          data.message || "Unable to unlock resume."
        );

        return;
      }

      setUnlocked(true);

    } catch {
      setError(
        "Unable to connect. Please try again."
      );

    } finally {
      setLoading(false);
      setPassword("");
      setShowPassword(false);
    }
  }

  return (
    <>
      {/* Resume access button */}

      <motion.button
        type="button"
        onClick={openModal}
        whileHover={
          reducedMotion ? undefined : { y: -3 }
        }
        whileTap={
          reducedMotion ? undefined : { scale: 0.97 }
        }
        className="
          inline-flex items-center justify-center gap-3
          rounded-xl border border-[#E89A56]/40
          bg-[#E89A56] px-6 py-4
          text-sm font-semibold text-black
          transition-colors duration-300
          hover:bg-[#FFB777]
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#E89A56]
        "
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="10"
            width="16"
            height="12"
            rx="2"
          />

          <path d="M8 10V6a4 4 0 0 1 8 0v4" />
        </svg>

        Access Resume
      </motion.button>

      {/* Native accessible modal */}

      <dialog
        ref={dialogRef}
        aria-labelledby="resume-modal-title"
        onCancel={(event) => {
          event.preventDefault();
          closeModal();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeModal();
          }
        }}
        className="
          fixed inset-0 m-auto
          max-h-[90dvh]
          w-[calc(100%-2rem)] max-w-md
          overflow-y-auto rounded-3xl
          border border-white/10
          bg-[#0D0D11] p-0 text-white
          shadow-2xl
          backdrop:bg-black/80
          backdrop:backdrop-blur-md
        "
      >
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: reducedMotion ? 0 : 20,
                scale: reducedMotion ? 1 : 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative overflow-hidden p-7 sm:p-10"
            >
              {/* Ambient glow */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -top-32 left-1/2 h-64 w-64
                  -translate-x-1/2 rounded-full
                  bg-[#E89A56]/10 blur-[90px]
                "
              />

              {/* Close button */}

              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                aria-label="Close resume access"
                className="
                  absolute right-5 top-5
                  flex h-9 w-9 items-center justify-center
                  rounded-full border border-white/10
                  text-white/50 transition-colors
                  hover:bg-white/10 hover:text-white
                  disabled:opacity-30
                "
              >
                <span aria-hidden="true">✕</span>
              </button>

              {/* Header */}

              <div className="relative mb-8 text-center">
                <motion.div
                  initial={{
                    scale: reducedMotion ? 1 : 0.8,
                  }}
                  animate={{ scale: 1 }}
                  className="
                    mx-auto mb-6 flex h-20 w-20
                    items-center justify-center
                    rounded-2xl border border-[#E89A56]/30
                    bg-[#E89A56]/10 text-[#E89A56]
                  "
                >
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <rect
                      x="4"
                      y="10"
                      width="16"
                      height="12"
                      rx="2"
                    />

                    {unlocked ? (
                      <path d="M8 10V6a4 4 0 0 1 8 0" />
                    ) : (
                      <path d="M8 10V6a4 4 0 0 1 8 0v4" />
                    )}

                    <path d="M12 15v3" />
                  </svg>
                </motion.div>

                <p
                  className="
                    mb-3 text-[10px] font-medium
                    uppercase tracking-[0.35em]
                    text-[#E89A56]
                  "
                >
                  Secure Document Access
                </p>

                <h2
                  id="resume-modal-title"
                  className="text-2xl font-semibold"
                >
                  {unlocked
                    ? "Access Granted"
                    : "Restricted Access"}
                </h2>

                <p className="mt-3 text-sm leading-6 text-white/45">
                  {unlocked
                    ? "Your temporary resume access has been authorized."
                    : "Enter the access password to securely view my resume."}
                </p>
              </div>

              {!unlocked ? (
                <form
                  onSubmit={unlockResume}
                  className="relative space-y-5"
                >
                  <div>
                    <label
                      htmlFor="resume-password"
                      className="mb-2 block text-xs text-white/60"
                    >
                      Access Password
                    </label>

                    <div className="relative">
                      <input
                        ref={passwordRef}
                        id="resume-password"
                        type={
                          showPassword ? "text" : "password"
                        }
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          setError("");
                        }}
                        placeholder="Enter your password"
                        maxLength={256}
                        autoComplete="current-password"
                        required
                        disabled={loading}
                        className="
                          w-full rounded-xl
                          border border-white/10
                          bg-white/[0.04]
                          py-4 pl-4 pr-16
                          text-sm text-white
                          outline-none
                          placeholder:text-white/25
                          focus:border-[#E89A56]/70
                          disabled:opacity-50
                        "
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        className="
                          absolute right-4 top-1/2
                          -translate-y-1/2
                          text-xs text-white/40
                          hover:text-white
                        "
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  {/* Error message */}

                  {error && (
                    <motion.div
                      role="alert"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="
                        rounded-lg border border-red-500/20
                        bg-red-500/10 px-4 py-3
                        text-xs leading-5 text-red-300
                      "
                    >
                      {error}
                    </motion.div>
                  )}

                  {/* Unlock button */}

                  <button
                    type="submit"
                    disabled={loading || !password}
                    className="
                      flex w-full items-center justify-center
                      gap-3 rounded-xl bg-[#E89A56]
                      px-5 py-4 text-sm font-semibold
                      text-black transition-colors
                      hover:bg-[#FFB777]
                      disabled:cursor-not-allowed
                      disabled:opacity-40
                    "
                  >
                    {loading && (
                      <span
                        aria-hidden="true"
                        className="
                          h-4 w-4 animate-spin rounded-full
                          border-2 border-black/20
                          border-t-black
                          motion-reduce:animate-none
                        "
                      />
                    )}

                    {loading
                      ? "Verifying Access..."
                      : "Unlock Resume →"}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <div
                    role="status"
                    className="
                      rounded-xl border border-emerald-500/20
                      bg-emerald-500/10 p-4
                      text-center text-xs text-emerald-300
                    "
                  >
                    ✓ Authentication successful.
                    Access is valid for 10 minutes.
                  </div>

                  <a
                    href="/api/resume/view"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex w-full items-center justify-center
                      rounded-xl bg-[#E89A56] px-5 py-4
                      text-sm font-semibold text-black
                      transition-colors hover:bg-[#FFB777]
                    "
                  >
                    View Resume ↗
                  </a>
                </motion.div>
              )}

              {/* Contact information */}

              <div className="mt-8 border-t border-white/10 pt-6 text-center">
                <p className="text-xs text-white/35">
                  Don&apos;t have the access password?
                </p>

                <a
                  href={PROFILE.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    mt-2 inline-block text-xs
                    text-[#E89A56] transition-colors
                    hover:text-[#FFB777]
                  "
                >
                  Connect with me on LinkedIn ↗
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}