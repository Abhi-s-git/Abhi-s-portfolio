import { create } from "zustand";

interface CameraTelemetry {
  heading: number;
  elevation: number;
  distance: number;
}

interface CameraState extends CameraTelemetry {
  updateTelemetry: (telemetry: CameraTelemetry) => void;
}

export const useCameraStore = create<CameraState>((set) => ({
  heading: 0,

  elevation: 0,

  distance: 0,

  updateTelemetry: (telemetry) => set(telemetry),
}));