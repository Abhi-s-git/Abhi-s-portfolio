import type { PlanetId } from "../types/planet";

interface LabelProjection {
  x: number;
  y: number;
  scale: number;
  visible: boolean;
}

const labelElements = new Map<PlanetId, HTMLDivElement>();

export function registerPlanetLabel(
  planetId: PlanetId,
  element: HTMLDivElement | null
) {
  if (element) {
    labelElements.set(planetId, element);
  } else {
    labelElements.delete(planetId);
  }
}

export function updatePlanetLabel(
  planetId: PlanetId,
  projection: LabelProjection
) {
  const element = labelElements.get(planetId);

  if (!element) return;

  if (!projection.visible) {
    element.style.visibility = "hidden";
    return;
  }

  element.style.visibility = "visible";

  element.style.transform = `
    translate3d(${projection.x}px, ${projection.y}px, 0)
    translate(-50%, -50%)
    scale(${projection.scale})
  `;
}

export function hidePlanetLabels() {
  labelElements.forEach((element) => {
    element.style.visibility = "hidden";
  });
}