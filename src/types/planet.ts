export type PlanetId =
  | "about"
  | "location"
  | "education"
  | "internships"
  | "projects"
  | "experience"
  | "contact";

export type PlanetPosition = [
  number,
  number,
  number
];

export interface PlanetConfig {
  id: PlanetId;

  name: string;

  description: string;

  route: string;

  radius: number;

  position: PlanetPosition;

  color: string;

  atmosphereColor: string;

  rotationSpeed: number;

  roughness: number;

  metalness: number;

  axialTilt: number;
}