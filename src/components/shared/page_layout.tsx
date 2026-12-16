"use client";

import { useEffect } from "react";

import type { ReactNode, CSSProperties } from "react";

import PageHeader from "./page_header";
import PageFooter from "./page_footer";
import PageTransition from "./page_transition";

import { PLANETS } from "../../data/planets";

import type { PlanetId } from "../../types/planet";

import { useNavigationStore } from "../../stores/navigation_store";
import { useTransitionStore } from "../../stores/transition_store";
import { useInteractionStore } from "../../stores/interaction_store";

interface PageLayoutProps {
  planetId: PlanetId;
  children: ReactNode;
}

export default function PageLayout({
  planetId,
  children,
}: PageLayoutProps) {
  const planet = PLANETS.find(
    (item) => item.id === planetId
  );

  useEffect(() => {
    useNavigationStore
      .getState()
      .resetNavigation();

    useTransitionStore
      .getState()
      .resetTransition();

    useInteractionStore
      .getState()
      .setHoveredPlanet(null);
  }, [planetId]);

  if (!planet) return null;

  return (
    <div
      className="
        relative min-h-dvh
        bg-[#050507]
        text-white
      "
      style={
        {
          "--planet-accent": planet.atmosphereColor,
          "--planet-color": planet.color,
        } as CSSProperties
      }
    >
      {/* Shared navigation header */}

      <PageHeader planetId={planetId} />

      {/* Individual page content */}

      <main className="relative min-h-[calc(100dvh-80px)] overflow-x-clip">

        <PageTransition key={planetId}>

          {children}

        </PageTransition>

      </main>

      {/* Previous and next destinations */}

      <PageFooter planetId={planetId} />

    </div>
  );
}