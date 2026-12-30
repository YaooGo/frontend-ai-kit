export type Rgb = [number, number, number];

interface SolarKeyframe {
  hour: number;
  label: string;
  skyTop: Rgb;
  skyMid: Rgb;
  skyBot: Rgb;
  sunOuter: Rgb;
  sunCore: Rgb;
  horizon: Rgb;
  stars: number;
}

export interface SolarAtmosphere {
  hour: number;
  label: string;
  isDark: boolean;
  skyGradient: string;
  sunOuterGradient: string;
  sunCoreGradient: string;
  horizonGradient: string;
  veilBg: string;
  sunX: number;
  sunY: number;
  starsOpacity: number;
}

// Carefully tuned, gallery-grade Apple Weather / VisionOS restrained solar keyframes.
// Zero garish neon, zero muddy corporate blue, airy frosted-glass readability at every hour.
const SOLAR_KEYFRAMES: SolarKeyframe[] = [
  {
    hour: 0,
    label: '星夜深蓝',
    skyTop: [9, 17, 36],
    skyMid: [15, 29, 58],
    skyBot: [23, 46, 89],
    sunOuter: [63, 115, 196],
    sunCore: [166, 200, 255],
    horizon: [36, 74, 138],
    stars: 0.48,
  },
  {
    hour: 6.25,
    label: '清晨微曦',
    skyTop: [240, 244, 250],
    skyMid: [251, 241, 234],
    skyBot: [252, 226, 205],
    sunOuter: [255, 183, 135],
    sunCore: [255, 228, 200],
    horizon: [255, 208, 172],
    stars: 0,
  },
  {
    hour: 12.5,
    label: '正午晴空',
    skyTop: [236, 243, 252],
    skyMid: [246, 248, 252],
    skyBot: [250, 249, 246],
    sunOuter: [255, 232, 186],
    sunCore: [255, 249, 234],
    horizon: [212, 230, 250],
    stars: 0,
  },
  {
    hour: 17.75,
    label: '落日橘金',
    skyTop: [239, 234, 243],
    skyMid: [252, 228, 210],
    skyBot: [252, 196, 156],
    sunOuter: [255, 142, 71],
    sunCore: [255, 210, 143],
    horizon: [255, 161, 102],
    stars: 0.04,
  },
  {
    hour: 20.25,
    label: '暮光冰蓝',
    skyTop: [17, 30, 61],
    skyMid: [29, 53, 100],
    skyBot: [54, 88, 145],
    sunOuter: [93, 150, 232],
    sunCore: [184, 214, 255],
    horizon: [214, 141, 115],
    stars: 0.34,
  },
  {
    hour: 24,
    label: '星夜深蓝',
    skyTop: [9, 17, 36],
    skyMid: [15, 29, 58],
    skyBot: [23, 46, 89],
    sunOuter: [63, 115, 196],
    sunCore: [166, 200, 255],
    horizon: [36, 74, 138],
    stars: 0.48,
  },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpRgb = (c1: Rgb, c2: Rgb, t: number): Rgb => [
  Math.round(lerp(c1[0], c2[0], t)),
  Math.round(lerp(c1[1], c2[1], t)),
  Math.round(lerp(c1[2], c2[2], t)),
];
const rgba = (c: Rgb, alpha: number) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;

export function getInitialLocalHour(): number {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('hour');
    if (param !== null) {
      const parsed = Number(param);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed < 24) {
        return parsed;
      }
    }
  }
  const now = new Date();
  return now.getHours() + now.getMinutes() / 60;
}

export function computeSolarAtmosphere(hourInput: number): SolarAtmosphere {
  const hour = ((hourInput % 24) + 24) % 24;
  let a = SOLAR_KEYFRAMES[0];
  let b = SOLAR_KEYFRAMES[1];
  for (let i = 0; i < SOLAR_KEYFRAMES.length - 1; i++) {
    if (hour >= SOLAR_KEYFRAMES[i].hour && hour <= SOLAR_KEYFRAMES[i + 1].hour) {
      a = SOLAR_KEYFRAMES[i];
      b = SOLAR_KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(0.001, b.hour - a.hour);
  const t = (hour - a.hour) / span;
  const st = t * t * (3 - 2 * t);
  const nearest = t < 0.5 ? a : b;
  const isDark = hour >= 19.25 || hour < 5.5;

  const skyTop = lerpRgb(a.skyTop, b.skyTop, st);
  const skyMid = lerpRgb(a.skyMid, b.skyMid, st);
  const skyBot = lerpRgb(a.skyBot, b.skyBot, st);
  const sunOuter = lerpRgb(a.sunOuter, b.sunOuter, st);
  const sunCore = lerpRgb(a.sunCore, b.sunCore, st);
  const horizon = lerpRgb(a.horizon, b.horizon, st);
  const starsOpacity = lerp(a.stars, b.stars, st);

  // Subtle restrained arc across top sky
  let sunX = 50;
  let sunY = 22;
  if (hour >= 5.5 && hour <= 19.25) {
    const p = (hour - 5.5) / 13.75;
    sunX = 16 + p * 68;
    sunY = 58 - Math.sin(p * Math.PI) * 44;
  } else {
    const nightH = hour < 5.5 ? hour + 4.75 : hour - 19.25;
    const p = nightH / 10.25;
    sunX = 22 + p * 56;
    sunY = 28 - Math.sin(p * Math.PI) * 14;
  }

  // Restrained, airy alpha levels (克制轻透) so foreground typography always stays razor-sharp
  const outerAlpha = isDark ? 0.32 : 0.42;
  const coreAlpha = isDark ? 0.22 : 0.50;
  const horAlpha = isDark ? 0.24 : 0.32;

  return {
    hour,
    label: nearest.label,
    isDark,
    skyGradient: `linear-gradient(168deg, ${rgba(skyTop, 1)} 0%, ${rgba(skyMid, 1)} 52%, ${rgba(skyBot, 1)} 100%)`,
    sunOuterGradient: `radial-gradient(circle, ${rgba(sunOuter, outerAlpha)} 0%, ${rgba(sunOuter, 0)} 70%)`,
    sunCoreGradient: `radial-gradient(circle, ${rgba(sunCore, coreAlpha)} 0%, ${rgba(sunCore, 0)} 72%)`,
    horizonGradient: `radial-gradient(ellipse at 50% 62%, ${rgba(horizon, horAlpha)} 0%, transparent 72%)`,
    veilBg: isDark ? 'rgba(9, 16, 32, 0.30)' : 'rgba(255, 255, 255, 0.48)',
    sunX,
    sunY,
    starsOpacity,
  };
}
