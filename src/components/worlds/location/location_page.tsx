"use client";

import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

import PageLayout from "../../shared/page_layout";

import LocationEntry from "./location_entry";
import LocationHero from "./location_hero";
import PalaceGallery from "./palace_gallery";
import ChamundiHills from "./chamundi_hills";
import MysoreDasara from "./mysore_dasara";
import PersonalConnection from "./personal_connection";

export default function LocationPage() {
  const [entryComplete, setEntryComplete] =
    useState(false);

  const reducedMotion = useReducedMotion();

  const completeEntry = useCallback(() => {
    setEntryComplete(true);
  }, []);

  useEffect(() => {
    if (entryComplete || reducedMotion) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [entryComplete, reducedMotion]);

  if (!entryComplete && !reducedMotion) {
    return (
      <LocationEntry onComplete={completeEntry} />
    );
  }

  return (
    <PageLayout planetId="location">

      <LocationHero />

      <PalaceGallery />

      <ChamundiHills />

      <MysoreDasara />

      <PersonalConnection />

    </PageLayout>
  );
}