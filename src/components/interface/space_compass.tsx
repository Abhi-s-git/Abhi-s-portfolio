"use client";

import { useCameraStore } from "../../stores/camera_store";

export default function SpaceCompass() {
  const heading = useCameraStore(
    (state) => state.heading
  );

  const elevation = useCameraStore(
    (state) => state.elevation
  );

  const distance = useCameraStore(
    (state) => state.distance
  );

  return (
    <div className="pointer-events-none flex select-none flex-col items-center">

      {/* Compass heading */}

      <p className="mb-3 text-[9px] uppercase tracking-[0.3em] text-white/40">
        Orientation
      </p>

      {/* Compass dial */}

      <div className="relative h-28 w-28 md:h-36 md:w-36">

        <svg
          viewBox="0 0 160 160"
          className="h-full w-full"
          aria-hidden="true"
        >

          {/* Outer ring */}

          <circle
            cx="80"
            cy="80"
            r="76"
            fill="none"
            stroke="white"
            strokeOpacity="0.15"
            strokeWidth="0.8"
          />

          {/* Inner ring */}

          <circle
            cx="80"
            cy="80"
            r="53"
            fill="none"
            stroke="white"
            strokeOpacity="0.12"
            strokeWidth="0.6"
          />

          {/* Rotating compass dial */}

          <g transform={`rotate(${-heading} 80 80)`}>

            {/* Degree markings */}

            {Array.from({ length: 72 }, (_, index) => {
              const angle = index * 5;

              const major = index % 6 === 0;

              return (
                <line
                  key={index}
                  x1="80"
                  y1="7"
                  x2="80"
                  y2={major ? "17" : "12"}
                  stroke="white"
                  strokeOpacity={major ? 0.65 : 0.2}
                  strokeWidth={major ? 1.2 : 0.6}
                  transform={`rotate(${angle} 80 80)`}
                />
              );
            })}

            {/* Cardinal directions */}

            <text
              x="80"
              y="33"
              textAnchor="middle"
              fill="#FDBA74"
              fontSize="10"
            >
              N
            </text>

            <text
              x="130"
              y="83"
              textAnchor="middle"
              fill="white"
              fillOpacity="0.6"
              fontSize="9"
            >
              E
            </text>

            <text
              x="80"
              y="134"
              textAnchor="middle"
              fill="white"
              fillOpacity="0.6"
              fontSize="9"
            >
              S
            </text>

            <text
              x="30"
              y="83"
              textAnchor="middle"
              fill="white"
              fillOpacity="0.6"
              fontSize="9"
            >
              W
            </text>

          </g>

          {/* Fixed directional pointer */}

          <path
            d="M 80 2 L 75 14 L 85 14 Z"
            fill="#FDBA74"
          />

          {/* Center crosshair */}

          <line
            x1="65"
            y1="80"
            x2="95"
            y2="80"
            stroke="white"
            strokeOpacity="0.25"
          />

          <line
            x1="80"
            y1="65"
            x2="80"
            y2="95"
            stroke="white"
            strokeOpacity="0.25"
          />

          {/* Center indicator */}

          <circle
            cx="80"
            cy="80"
            r="4"
            fill="#FDBA74"
          />

          <circle
            cx="80"
            cy="80"
            r="11"
            fill="none"
            stroke="#FDBA74"
            strokeOpacity="0.4"
          />

        </svg>

      </div>

      {/* Live heading */}

      <p className="mt-2 font-mono text-lg tracking-widest text-orange-200">
        {String(Math.round(heading) % 360).padStart(3, "0")}°
      </p>

      {/* Camera telemetry */}

      <div className="mt-3 space-y-1 font-mono text-[9px] tracking-wider text-white/40">

        <div className="flex justify-between gap-6">
          <span>ELEV</span>

          <span>
            {elevation >= 0 ? "+" : ""}
            {elevation.toFixed(1)}°
          </span>
        </div>

        <div className="flex justify-between gap-6">
          <span>DIST</span>

          <span>
            {distance.toFixed(1)} U
          </span>
        </div>

      </div>

      {/* Sector information */}

      <div className="mt-4 text-center">

        <p className="text-[8px] uppercase tracking-[0.3em] text-white/30">
          Sector 01
        </p>

        <p className="mt-1 text-[9px] tracking-[0.15em] text-white/60">
          THE SOLAR SYSTEM
        </p>

      </div>

    </div>
  );
}