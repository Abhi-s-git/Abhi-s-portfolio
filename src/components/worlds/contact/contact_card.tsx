"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { siGithub } from "simple-icons";

import type {
  ContactChannel,
  ContactChannelType,
} from "../../../data/contact";

/* ========================================
   CONTACT ICONS
======================================== */

function ContactIcon({
  type,
}: {
  type: ContactChannelType;
}) {
  if (type === "github") {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={siGithub.path} />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.047c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
      </svg>
    );
  }

  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="3"
      />

      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

/* ========================================
   ARROW ICON
======================================== */

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

/* ========================================
   COPY ICON
======================================== */

function CopyIcon({
  copied,
}: {
  copied: boolean;
}) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {copied ? (
        <path d="m5 12 4 4L19 6" />
      ) : (
        <>
          <rect
            x="8"
            y="8"
            width="12"
            height="12"
            rx="2"
          />

          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
        </>
      )}
    </svg>
  );
}

/* ========================================
   COMPONENT TYPES
======================================== */

interface ContactCardProps {
  channel: ContactChannel;
}

type CopyStatus = "idle" | "copied" | "error";

/* ========================================
   CONTACT CARD
======================================== */

export default function ContactCard({
  channel,
}: ContactCardProps) {
  const reducedMotion = useReducedMotion();

  const [copyStatus, setCopyStatus] =
    useState<CopyStatus>("idle");

  const timeoutRef =
    useRef<ReturnType<typeof setTimeout> | null>(
      null
    );

  const isEmail = channel.id === "email";
  const isAvailable = Boolean(channel.href);
  const copied = copyStatus === "copied";

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  /* Copy email address */

  async function copyEmail() {
    if (!channel.value) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(
        channel.value
      );

      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    timeoutRef.current = setTimeout(() => {
      setCopyStatus("idle");
    }, 3000);
  }

  return (
    <motion.article
      whileHover={
        reducedMotion ? undefined : { y: -5 }
      }
      transition={{
        duration: reducedMotion ? 0 : 0.25,
        ease: "easeOut",
      }}
      className="
        group relative flex h-full min-w-0
        flex-col overflow-hidden rounded-2xl
        border border-white/[0.08]
        bg-[#101014] p-6
        transition-colors duration-300
        hover:border-white/[0.18]
        md:p-8
      "
    >

      {/* Ambient accent glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-16 -top-16
          h-48 w-48 rounded-full
          opacity-[0.04] blur-[70px]
          transition-opacity duration-500
          group-hover:opacity-[0.12]
        "
        style={{
          backgroundColor: channel.accent,
        }}
      />

      {/* Contact icon */}

      <div
        className="
          relative flex h-16 w-16
          items-center justify-center
          rounded-xl border
        "
        style={{
          color: channel.accent,
          backgroundColor: `${channel.accent}10`,
          borderColor: `${channel.accent}25`,
        }}
      >
        <ContactIcon type={channel.id} />
      </div>

      {/* Channel heading */}

      <h3
        className="
          relative mt-6 text-xl
          font-medium tracking-tight
          text-white
        "
      >
        {channel.title}
      </h3>

      {/* Description */}

      <p
        className="
          relative mt-3 text-sm
          leading-6 text-white/55
        "
      >
        {channel.description}
      </p>

      {/* Visible contact information */}

      <p
        className="
          relative mt-5 select-text
          text-sm font-medium
          leading-6 text-white/80
          [overflow-wrap:anywhere]
        "
      >
        {channel.value ||
          "Email not configured"}
      </p>

      {/* Flexible spacing */}

      <div className="flex-1" />

      {/* Divider */}

      <div
        aria-hidden="true"
        className="
          relative mt-6 h-px
          bg-white/[0.07]
        "
      />

      {/* Contact actions */}

      <div
        className="
          relative mt-5 flex flex-wrap
          items-center gap-3
        "
      >

        {isAvailable ? (
          <a
            href={channel.href}
            target={
              channel.external
                ? "_blank"
                : undefined
            }
            rel={
              channel.external
                ? "noopener noreferrer"
                : undefined
            }
            className="
              inline-flex items-center
              gap-2 rounded-lg border
              px-4 py-3 text-xs
              font-medium transition-colors
              duration-300
              hover:bg-white/[0.07]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#C0D4E8]
            "
            style={{
              color: channel.accent,
              borderColor: `${channel.accent}30`,
            }}
          >
            {channel.actionLabel}

            <ArrowIcon />
          </a>
        ) : (
          <span
            className="
              rounded-lg border
              border-white/10 px-4 py-3
              text-xs text-white/40
            "
          >
            Unavailable
          </span>
        )}

        {/* Copy email button */}

        {isEmail && isAvailable && (
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copy email address"
            className="
              inline-flex items-center
              gap-2 rounded-lg border
              border-white/10 px-4 py-3
              text-xs font-medium
              text-white/65
              transition-colors duration-300
              hover:border-white/20
              hover:bg-white/[0.05]
              hover:text-white
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#C0D4E8]
            "
            style={{
              color: copied
                ? "#34D399"
                : undefined,
            }}
          >
            <CopyIcon copied={copied} />

            {copied ? "Copied!" : "Copy"}
          </button>
        )}

      </div>

      {/* Accessible copy confirmation */}

      {isEmail && (
        <div
          role="status"
          aria-live="polite"
          className="relative mt-2 min-h-5"
        >
          {copyStatus === "copied" && (
            <p className="text-xs text-emerald-400">
              Email copied to clipboard.
            </p>
          )}

          {copyStatus === "error" && (
            <p className="text-xs text-amber-400">
              Unable to copy. Select the email
              address to copy it manually.
            </p>
          )}
        </div>
      )}

    </motion.article>
  );
}