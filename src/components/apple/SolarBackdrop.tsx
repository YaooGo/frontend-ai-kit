import type { SolarAtmosphere } from '../../lib/solarAtmosphere';

interface SolarBackdropProps {
  solar: SolarAtmosphere;
}

export function SolarBackdrop({ solar }: SolarBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-700"
    >
      {/* 1. Continuous Solar Sky Base Gradient */}
      <div
        className="absolute inset-0 transition-[background] duration-700"
        style={{ background: solar.skyGradient }}
      />

      {/* 2. Celestial Solar / Lunar Ambient Outer Halo */}
      <div
        className="absolute h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[86px] transition-all duration-700"
        style={{
          left: `${solar.sunX}%`,
          top: `${solar.sunY}%`,
          background: solar.sunOuterGradient,
        }}
      />

      {/* 3. Soft Luminous Solar / Lunar Core */}
      <div
        className="absolute h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[38px] transition-all duration-700"
        style={{
          left: `${solar.sunX}%`,
          top: `${solar.sunY}%`,
          background: solar.sunCoreGradient,
        }}
      />

      {/* 4. Horizon Warmth / Glacial Depth Veil */}
      <div
        className="absolute -right-[10%] -bottom-[110px] -left-[10%] h-[340px] rounded-[50%] blur-[76px] transition-all duration-700"
        style={{ background: solar.horizonGradient }}
      />

      {/* 5. Whisper-Subtle Starlight (visible only during twilight & night) */}
      <div
        className="solar-stars absolute inset-0 transition-opacity duration-700"
        style={{ opacity: solar.starsOpacity }}
      />

      {/* 6. Full-Canvas Restrained Apple Frosted Glass Veil + Micro Etched Grain */}
      <div
        className="absolute inset-0 backdrop-blur-[46px] backdrop-saturate-[165%] transition-colors duration-700"
        style={{ background: solar.veilBg }}
      />
      <div
        className="absolute inset-0 opacity-[0.048] mix-blend-overlay"
        style={{
          backgroundImage: 'var(--apple-frost-noise)',
          backgroundSize: '140px 140px',
        }}
      />
    </div>
  );
}
