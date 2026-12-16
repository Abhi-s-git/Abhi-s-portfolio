"use client";

import type { ComponentType } from "react";

import { PLANETS } from "../../data/planets";

import type { PlanetId } from "../../types/planet";

import AboutPlanet from "../planets/variants/about_planet";
import LocationPlanet from "../planets/variants/location_planet";
import EducationPlanet from "../planets/variants/education_planet";
import InternshipsPlanet from "../planets/variants/internships_planet";
import ProjectsPlanet from "../planets/variants/projects_planet";
import ExperiencePlanet from "../planets/variants/experience_planet";
import ContactPlanet from "../planets/variants/contact_planet";

const PLANET_COMPONENTS: Record<
  PlanetId,
  ComponentType
> = {
  about: AboutPlanet,
  location: LocationPlanet,
  education: EducationPlanet,
  internships: InternshipsPlanet,
  projects: ProjectsPlanet,
  experience: ExperiencePlanet,
  contact: ContactPlanet,
};

export default function PlanetarySystem() {
  return (
    <group name="planetary-system">
      {PLANETS.map((planet) => {
        const PlanetComponent =
          PLANET_COMPONENTS[planet.id];

        return (
          <PlanetComponent key={planet.id} />
        );
      })}
    </group>
  );
}