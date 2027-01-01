import { useMemo, useRef, useState } from 'react';
import NumberFlow from '@number-flow/react';
import { motion } from 'motion/react';
import { useReward, confetti } from 'react-rewards';
import { toast } from 'sonner';
import {
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flag,
  Flame,
  Heart,
  Image as ImageIcon,
  Moon,
  Mountain,
  Pencil,
  RotateCcw,
  Shirt,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Video,
  Wallet,
} from 'lucide-react';
import { AppleReveal } from '../apple/AppleReveal';

export const FOUR_SEASONS_CLONE_PROMPT = `请按 Frontend AI Kit 的「松烟四季青（alpine-seasons）」整页样板 1:1 复刻一个四季山径旅程仪表盘：
1. 视觉规范：全幅插画级磨砂玻璃舞台 + 左侧悬浮竖排毛玻璃侧栏（点阵像素年份标识 + 深松绿激活胶囊 #1F3B36）+ 衬线体问候大标题 + 右上角胶囊指标与光影/四季切换栏，严格满足同心圆角（R28 -> p8 -> r20 -> r12）与 WCAG AA 对比度。
2. 四季更迭 + 光影流转：支持 春（樱雾粉青）/ 夏（晴山松绿）/ 秋（枫染暖杏）/ 冬（雪松冰蓝）四套山峦、植被与飘落粒子（花瓣/云影/枫叶/雪花），并支持 自动 / 日出 / 正午 / 落日 / 夜晚 5 种天空光照与星空小屋亮灯。
3. 游戏化攀登与角色变装（禁止手搓动画，必须使用开源库）：
   - 数字与进度：@number-flow/react（积分、连续天数、完成百分比）
   - 物理位移与切换：motion（layoutId 侧栏滑块、旅人沿山径点位弹簧攀登、粒子飘落）
   - 登顶奖励与提示：react-rewards（登顶撒花）+ sonner（换装与打卡回执）
   - 角色变装系统：支持一键或点击角色切换 4 套穿搭（草帽旅人 / 森林卫衣 / 枫叶围巾 / 极光冲锋衣）。
4. 源码参考：https://github.com/YaooGo/frontend-ai-kit/blob/main/src/components/showcase/FourSeasonsTemplate.tsx`;

type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';
type TimeMode = 'auto' | 'sunrise' | 'noon' | 'sunset' | 'night';
type OutfitId = 'straw' | 'forest' | 'maple' | 'aurora';

interface SeasonPalette {
  id: SeasonId;
  label: string;
  tag: string;
  sky: Record<Exclude<TimeMode, 'auto'>, [string, string, string]>;
  farMountain: string;
  midMountain: string;
  heroMountainLeft: string;
  heroMountainRight: string;
  snowCap: string;
  meadowTop: string;
  meadowBottom: string;
  treePrimary: string;
  treeSecondary: string;
  pineDark: string;
  pineLight: string;
  accentPill: string;
  particleColor: string;
  particleShape: 'petal' | 'sparkle' | 'leaf' | 'snow';
  flowerColor: string;
}

const SEASONS: Record<SeasonId, SeasonPalette> = {
  spring: {
    id: 'spring',
    label: '春',
    tag: '樱雾萌芽',
    sky: {
      sunrise: ['#F6D4D8', '#FCE9DF', '#F3F4E8'],
      noon: ['#BCE0DC', '#DFEFE8', '#F6EAEB'],
      sunset: ['#E6B8C2', '#F7D2BE', '#FAE7D4'],
      night: ['#162632', '#243B4A', '#34495A'],
    },
    farMountain: '#98B7B2',
    midMountain: '#7DA49A',
    heroMountainLeft: '#6A948D',
    heroMountainRight: '#567E79',
    snowCap: '#FAF8FA',
    meadowTop: '#A8CC9B',
    meadowBottom: '#8CB680',
    treePrimary: '#F2B2C2',
    treeSecondary: '#F8CED8',
    pineDark: '#3E6B58',
    pineLight: '#588972',
    accentPill: '#21443D',
    particleColor: '#F7B7C8',
    particleShape: 'petal',
    flowerColor: '#FCE2EB',
  },
  summer: {
    id: 'summer',
    label: '夏',
    tag: '晴山松风',
    sky: {
      sunrise: ['#BFD7DC', '#E6E4D1', '#F7E1BE'],
      noon: ['#9BC2CB', '#CEE2D4', '#F1E9CE'],
      sunset: ['#9AB3BE', '#DFCBB2', '#F5D6A8'],
      night: ['#12222B', '#1D333F', '#29434F'],
    },
    farMountain: '#8EA99E',
    midMountain: '#789A88',
    heroMountainLeft: '#648387',
    heroMountainRight: '#4C6B73',
    snowCap: '#F7FAFB',
    meadowTop: '#9AC27E',
    meadowBottom: '#7EA962',
    treePrimary: '#5D9B5A',
    treeSecondary: '#7AB86F',
    pineDark: '#274E42',
    pineLight: '#3B6D59',
    accentPill: '#1F3B36',
    particleColor: '#FFF7D6',
    particleShape: 'sparkle',
    flowerColor: '#FFF6C8',
  },
  autumn: {
    id: 'autumn',
    label: '秋',
    tag: '枫染晚晴',
    sky: {
      sunrise: ['#D9B8A6', '#F0D4B4', '#FAE6C8'],
      noon: ['#C9BCA8', '#E7D5BA', '#F7E8CF'],
      sunset: ['#B58D86', '#DFAC8E', '#F4CEA6'],
      night: ['#221D29', '#342B3B', '#47394A'],
    },
    farMountain: '#AD9181',
    midMountain: '#9B7562',
    heroMountainLeft: '#876354',
    heroMountainRight: '#6B4D44',
    snowCap: '#FAF3EA',
    meadowTop: '#C9A86C',
    meadowBottom: '#B08D52',
    treePrimary: '#D97B48',
    treeSecondary: '#E7A254',
    pineDark: '#4D5A3D',
    pineLight: '#6A7852',
    accentPill: '#4A3128',
    particleColor: '#DC6B3F',
    particleShape: 'leaf',
    flowerColor: '#FDE2B8',
  },
  winter: {
    id: 'winter',
    label: '冬',
    tag: '雪松初霁',
    sky: {
      sunrise: ['#BCCCE0', '#DFDCEB', '#F4E5E5'],
      noon: ['#B1C7DC', '#D4E2F0', '#EEF4FA'],
      sunset: ['#9AAFC8', '#C8C6DC', '#E8D6DC'],
      night: ['#0F1926', '#1A2A3F', '#273D56'],
    },
    farMountain: '#9EB3C6',
    midMountain: '#849DB5',
    heroMountainLeft: '#6E88A3',
    heroMountainRight: '#57708B',
    snowCap: '#FFFFFF',
    meadowTop: '#DCE7F0',
    meadowBottom: '#C7D8E6',
    treePrimary: '#A5C0D6',
    treeSecondary: '#D8E7F3',
    pineDark: '#2F4D5E',
    pineLight: '#496E82',
    accentPill: '#1E3446',
    particleColor: '#FFFFFF',
    particleShape: 'snow',
    flowerColor: '#FFFFFF',
  },
};

interface OutfitSpec {
  id: OutfitId;
  name: string;
  hatStyle: 'straw' | 'beanie' | 'cap' | 'hood';
  hatColor: string;
  hatBand: string;
  jacketColor: string;
  packColor: string;
  scarfColor?: string;
}

const OUTFITS: OutfitSpec[] = [
  {
    id: 'straw',
    name: '草帽旅人',
    hatStyle: 'straw',
    hatColor: '#F2CA7A',
    hatBand: '#D96B52',
    jacketColor: '#F2B857',
    packColor: '#D97254',
  },
  {
    id: 'forest',
    name: '森林卫衣',
    hatStyle: 'cap',
    hatColor: '#2B5B4E',
    hatBand: '#E9F2EC',
    jacketColor: '#3C7A67',
    packColor: '#C99559',
  },
  {
    id: 'maple',
    name: '枫叶围巾',
    hatStyle: 'beanie',
    hatColor: '#B8503C',
    hatBand: '#F5DFC6',
    jacketColor: '#E59A5A',
    packColor: '#6C473C',
    scarfColor: '#C94E3E',
  },
  {
    id: 'aurora',
    name: '极光冲锋衣',
    hatStyle: 'hood',
    hatColor: '#4E6B8A',
    hatBand: '#D8E8F5',
    jacketColor: '#5C82A6',
    packColor: '#2B3D52',
    scarfColor: '#F2C166',
  },
];

const SIDEBAR_ITEMS = [
  { id: 'today', label: '今天', icon: Sun, subtitle: '今日攀登清单 · 完成后自动登顶' },
  { id: 'journey', label: '旅程', icon: Mountain, subtitle: '本月已累计登顶 10 次 · 保持连续纪录' },
  { id: 'goals', label: '目标', icon: Flag, subtitle: 'Q2 核心目标完成度 68% · 稳步推进' },
  { id: 'create', label: '创作', icon: Video, subtitle: '本周灵感卡片 4 篇 · 已归档 2 篇' },
  { id: 'finance', label: '收支', icon: Wallet, subtitle: '本月预算结余充足 · 保持理性消费' },
  { id: 'health', label: '健康', icon: Heart, subtitle: '今日步数 6,420 步 · 晚间伸展提醒' },
  { id: 'review', label: '月度回顾', icon: BookOpen, subtitle: '5 月关键词复盘与高光时刻记录' },
  { id: 'calendar', label: '日历', icon: Calendar, subtitle: '近 7 日节律稳定 · 晨间专注率 92%' },
  { id: 'vision', label: '愿景板', icon: ImageIcon, subtitle: '2027 理想生活图景 · 4 张收藏' },
] as const;

const KEYWORDS = ['自在', '专注', '松弛', '向上', '发光'] as const;

interface TrailQuest {
  id: string;
  title: string;
  meta: string;
  points: number;
}

const INITIAL_QUESTS: TrailQuest[] = [
  { id: 'q1', title: '晨间深度阅读与笔记 30 分钟', meta: '+40 积分 · 专注营地', points: 40 },
  { id: 'q2', title: '打磨 1 个产品界面交互细节', meta: '+50 积分 · 半山云台', points: 50 },
  { id: 'q3', title: '日落前户外散步 4,000 步', meta: '+40 积分 · 登顶旗帜', points: 40 },
];

// Waypoints aligned right onto the central snow-capped mountain peak (viewBox 0 0 840 390)
const TRAIL_STOPS = [
  { x: 312, y: 344, pct: 0 },
  { x: 404, y: 274, pct: 33 },
  { x: 320, y: 204, pct: 67 },
  { x: 356, y: 102, pct: 100 },
] as const;

interface WeatherParticle {
  id: number;
  left: string;
  top?: string;
  delay: number;
  dur: number;
  size: number;
  drift: number;
  opacity: number;
  variant: number;
}

const SNOW_PARTICLES: WeatherParticle[] = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${3 + ((i * 31) % 94)}%`,
  delay: -((i * 0.73) % 10),
  dur: 6.2 + (i % 5) * 1.45,
  size: i % 3 === 0 ? 13 : i % 2 === 0 ? 8 : 5.5,
  drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 11),
  opacity: i % 3 === 0 ? 0.95 : 0.75,
  variant: i % 3,
}));

const LEAF_PARTICLES: WeatherParticle[] = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${5 + ((i * 29) % 90)}%`,
  delay: -((i * 0.95) % 11),
  dur: 7.4 + (i % 5) * 1.3,
  size: 13 + (i % 4) * 3,
  drift: (i % 2 === 0 ? 1 : -1) * (32 + (i % 4) * 14),
  opacity: 0.94,
  variant: i % 4,
}));

const PETAL_PARTICLES: WeatherParticle[] = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 27) % 92)}%`,
  delay: -((i * 0.85) % 10),
  dur: 7.2 + (i % 4) * 1.4,
  size: 10 + (i % 3) * 3,
  drift: 48 + (i % 4) * 20,
  opacity: 0.9,
  variant: i % 3,
}));

const SUMMER_MOTES: WeatherParticle[] = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${12 + ((i * 23) % 82)}%`,
  top: `${48 + ((i * 19) % 44)}%`,
  delay: -((i * 0.8) % 8),
  dur: 5.5 + (i % 4) * 1.3,
  size: 4 + (i % 3) * 2,
  drift: (i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 14),
  opacity: 0.85,
  variant: i % 2,
}));

const LEAF_COLORS = ['#D94E34', '#E67E32', '#F2B441', '#C1452C'] as const;
const PETAL_COLORS = ['#F9B2C6', '#FCD3DF', '#F493B0'] as const;

interface FourSeasonsTemplateProps {
  siteDarkMode: boolean;
  onSelectAlpinePalette: () => void;
}

export function FourSeasonsTemplate({
  siteDarkMode,
  onSelectAlpinePalette,
}: FourSeasonsTemplateProps) {
  const [season, setSeason] = useState<SeasonId>('summer');
  const [timeMode, setTimeMode] = useState<TimeMode>('auto');
  const [outfitIdx, setOutfitIdx] = useState<number>(0);
  const [activeNav, setActiveNav] = useState<(typeof SIDEBAR_ITEMS)[number]['id']>('today');
  const [keywordIdx, setKeywordIdx] = useState<number>(0);
  const [dayOffset, setDayOffset] = useState<number>(0);
  const [doneIds, setDoneIds] = useState<string[]>([]);

  const summitRef = useRef<HTMLDivElement>(null);
  const { reward: burstSummit } = useReward(summitRef, confetti, {
    count: 42,
    spread: 72,
    colors: ['#1F3B36', '#F2B857', '#7AB86F', '#F7B7C8', '#FFFFFF'],
  });

  const effectiveTime: Exclude<TimeMode, 'auto'> =
    timeMode === 'auto' ? (siteDarkMode ? 'night' : 'sunset') : timeMode;
  const isNight = effectiveTime === 'night';
  const palette = SEASONS[season];
  const skyColors = palette.sky[effectiveTime];
  const outfit = OUTFITS[outfitIdx];

  const completedCount = doneIds.length;
  const stop = TRAIL_STOPS[Math.min(completedCount, TRAIL_STOPS.length - 1)];
  const earnedPoints = INITIAL_QUESTS.reduce(
    (sum, q) => sum + (doneIds.includes(q.id) ? q.points : 0),
    0
  );
  const totalPoints = 2770 + earnedPoints;
  const streakDays = completedCount === INITIAL_QUESTS.length ? 11 : 10;

  const dateLabel = useMemo(() => {
    const base = new Date(2027, 4, 28 + dayOffset); // 2027-05-28
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    return `${base.getFullYear()}年${base.getMonth() + 1}月${base.getDate()}日 ${weekdays[base.getDay()]}`;
  }, [dayOffset]);

  const greetingText =
    effectiveTime === 'sunrise'
      ? 'Good morning,'
      : effectiveTime === 'noon'
        ? 'Good afternoon,'
        : effectiveTime === 'sunset'
          ? 'Good evening,'
          : 'Good night,';

  const activeNavMeta = SIDEBAR_ITEMS.find((i) => i.id === activeNav) || SIDEBAR_ITEMS[0];

  const handleToggleQuest = (quest: TrailQuest) => {
    setDoneIds((prev) => {
      const exists = prev.includes(quest.id);
      const next = exists ? prev.filter((id) => id !== quest.id) : [...prev, quest.id];
      if (!exists && next.length === INITIAL_QUESTS.length) {
        window.setTimeout(() => burstSummit(), 160);
        toast.success('已成功登顶山峰！', {
          description: `今日 3/3 任务全部完成 · 总积分 ${2770 + 130}`,
        });
      } else if (!exists) {
        toast.success(`向上攀登一步 · +${quest.points} 积分`, {
          description: quest.title,
        });
      }
      return next;
    });
  };

  const handleCycleOutfit = () => {
    const nextIdx = (outfitIdx + 1) % OUTFITS.length;
    setOutfitIdx(nextIdx);
    toast.success(`已切换穿搭：${OUTFITS[nextIdx].name}`, {
      description: '点击山径上的小人或右上角「变装」均可随时换装',
    });
  };

  const handleSelectSeason = (next: SeasonId) => {
    setSeason(next);
    const matchingOutfit: Record<SeasonId, number> = {
      spring: 1,
      summer: 0,
      autumn: 2,
      winter: 3,
    };
    setOutfitIdx(matchingOutfit[next]);
    onSelectAlpinePalette();
  };

  const hudGlassClass = isNight
    ? 'border-white/15 bg-[#12202A]/68 text-[#f1f6f5] shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
    : 'border-white/75 bg-white/56 text-[#1a2e2a] shadow-[0_8px_24px_rgba(24,46,42,0.08)]';

  return (
    <AppleReveal delay={0.04}>
      <div
        className="relative overflow-hidden rounded-[30px] border p-2.5 shadow-[0_24px_70px_rgba(15,28,26,0.14)] transition-all duration-700 sm:p-3.5"
        style={{
          borderColor: isNight ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.85)',
          background: `linear-gradient(180deg, ${skyColors[0]} 0%, ${skyColors[1]} 46%, ${skyColors[2]} 100%)`,
          color: isNight ? '#f1f6f5' : '#182b27',
        }}
      >
        <div
          ref={summitRef}
          className="pointer-events-none absolute top-[28%] left-[56%] z-40"
        />

        {/* Scenic illustrated background layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]">
          <svg
            viewBox="0 0 1120 620"
            preserveAspectRatio="xMidYMax slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* Twinkling Night Stars */}
            {isNight &&
              [
                [180, 72, 1.8, 0],
                [290, 48, 1.4, -1.2],
                [420, 84, 2.0, -2.4],
                [560, 56, 1.5, -0.7],
                [690, 42, 1.9, -1.8],
                [820, 76, 1.3, -2.9],
                [950, 58, 1.8, -0.4],
                [1030, 92, 1.4, -2.1],
                [510, 122, 1.2, -1.5],
                [760, 114, 1.5, -0.9],
              ].map(([cx, cy, r, d], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="#FFFFFF"
                  className="season-star"
                  style={{
                    transformOrigin: `${cx}px ${cy}px`,
                    animation: `season-star-twinkle ${2.8 + (idx % 3) * 0.9}s ease-in-out ${d}s infinite`,
                  }}
                />
              ))}

            {/* Sun or Moon */}
            {isNight ? (
              <g transform="translate(462, 232)">
                <circle
                  cx="0"
                  cy="0"
                  r="30"
                  fill="#F9E9B8"
                  className="season-sun-halo"
                  style={{
                    transformOrigin: '0px 0px',
                    animation: 'season-sun-pulse 5.5s ease-in-out infinite',
                  }}
                />
                <path
                  d="M 8 -18 A 19 19 0 1 0 18 11 A 15 15 0 1 1 8 -18 Z"
                  fill="#FBF0C9"
                />
              </g>
            ) : (
              <g transform={effectiveTime === 'noon' ? 'translate(476, 198)' : 'translate(454, 294)'}>
                <circle
                  cx="0"
                  cy="0"
                  r="60"
                  fill="#FFF3C4"
                  className="season-sun-halo"
                  style={{
                    transformOrigin: '0px 0px',
                    animation: 'season-sun-pulse 4.8s ease-in-out infinite',
                  }}
                />
                <circle cx="0" cy="0" r="34" fill="#FBE094" opacity="0.45" />
                <circle cx="0" cy="0" r="22" fill="#F9D776" />
              </g>
            )}

            {/* Gently Drifting Stylized Clouds */}
            <g opacity={isNight ? 0.16 : 0.76} fill="#FFFFFF">
              <path
                className="season-cloud"
                style={{ animation: 'season-cloud-drift 18s ease-in-out -3s infinite' }}
                d="M620 144h54a12 12 0 0 0 0-24h-4a18 18 0 0 0-34-4 13 13 0 0 0-16 14 14 14 0 0 0 0 14Z"
              />
              <path
                className="season-cloud"
                style={{ animation: 'season-cloud-drift 24s ease-in-out -9s infinite' }}
                d="M746 186h70a14 14 0 0 0 0-28h-6a22 22 0 0 0-41-5 15 15 0 0 0-23 16 17 17 0 0 0 0 17Z"
              />
              <path
                className="season-cloud"
                style={{ animation: 'season-cloud-drift 21s ease-in-out -14s infinite' }}
                d="M982 134h56a12 12 0 0 0 0-24h-5a17 17 0 0 0-32-4 13 13 0 0 0-19 14 14 14 0 0 0 0 14Z"
              />
            </g>

            {/* Gliding Distant Birds in Daytime (Spring / Summer / Autumn) */}
            {!isNight && season !== 'winter' && (
              <g
                stroke="#39524E"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                opacity="0.55"
                className="season-birds"
                style={{ animation: 'season-bird-glide 9s ease-in-out infinite' }}
              >
                <path d="M472 228 q5 -6 10 0 q5 -6 10 0" />
                <path d="M498 242 q4 -5 8 0 q4 -5 8 0" />
                <path d="M484 252 q3.5 -4 7 0 q3.5 -4 7 0" />
              </g>
            )}

            {/* Far mountains */}
            <polygon points="0,480 140,295 290,480" fill={palette.farMountain} opacity="0.82" />
            <polygon points="180,480 352,250 518,480" fill={palette.midMountain} opacity="0.9" />
            <polygon points="690,480 865,244 1030,480" fill={palette.farMountain} opacity="0.85" />
            <polygon points="900,480 1045,274 1140,480" fill={palette.midMountain} opacity="0.88" />
            <polygon points="1012,319 1045,274 1076,317 1058,310 1045,321 1030,311" fill={palette.snowCap} opacity="0.9" />

            {/* Central Hero Alpine Peak */}
            <polygon points="348,480 572,172 786,480" fill={palette.heroMountainLeft} />
            <polygon points="572,172 786,480 594,480" fill={palette.heroMountainRight} />
            {/* Snow cap */}
            <polygon
              points="514,252 572,172 628,252 606,241 590,261 572,243 552,262 534,242"
              fill={palette.snowCap}
            />

            {/* Secondary foreground hill */}
            <polygon points="720,480 862,318 996,480" fill={palette.midMountain} />

            {/* Rolling meadow */}
            <path
              d="M0 448 Q280 422 560 446 T1120 442 L1120 620 L0 620 Z"
              fill={palette.meadowTop}
            />
            <path
              d="M0 492 Q360 472 720 496 T1120 486 L1120 620 L0 620 Z"
              fill={palette.meadowBottom}
              opacity="0.72"
            />

            {/* Cozy alpine cabin on the right */}
            <g transform="translate(748, 398)">
              <rect x="10" y="18" width="70" height="44" rx="2" fill="#7D5E52" />
              <polygon points="0,24 45,-6 90,24" fill="#5A3F38" />
              <rect x="64" y="-2" width="11" height="20" fill="#6D4F45" />
              {/* Animated Rising Chimney Smoke */}
              {[0, -1.6, -3.2].map((d, i) => (
                <circle
                  key={i}
                  cx="70"
                  cy="-8"
                  r="5.5"
                  fill="#FFFFFF"
                  className="season-smoke"
                  style={{
                    transformOrigin: '70px -8px',
                    animation: `season-smoke-rise 4.8s ease-out ${d}s infinite`,
                  }}
                />
              ))}
              {/* Door */}
              <path d="M22 62 V38 a8 8 0 0 1 16 0 V62 Z" fill="#46312C" />
              {/* Warm glowing window */}
              <rect
                x="50"
                y="34"
                width="20"
                height="16"
                rx="2"
                fill={isNight ? '#FFE082' : '#F6D37B'}
              />
              {isNight && (
                <ellipse cx="60" cy="42" rx="24" ry="18" fill="#FFD56B" opacity="0.24" />
              )}
              <line x1="60" y1="34" x2="60" y2="50" stroke="#5A3F38" strokeWidth="1.8" />
              <line x1="50" y1="42" x2="70" y2="42" stroke="#5A3F38" strokeWidth="1.8" />
            </g>

            {/* Pines & seasonal deciduous trees */}
            {[
              { x: 965, y: 374, s: 1.15 },
              { x: 998, y: 392, s: 0.92 },
              { x: 704, y: 406, s: 0.72 },
              { x: 668, y: 418, s: 0.56 },
              { x: 56, y: 398, s: 1.05 },
              { x: 98, y: 410, s: 0.85 },
            ].map((tree, idx) => (
              <g key={idx} transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}>
                <rect x="-4" y="42" width="8" height="22" fill="#5B4438" />
                <polygon points="0,-16 -22,20 22,20" fill={palette.pineLight} />
                <polygon points="0,4 -26,44 26,44" fill={palette.pineDark} />
                {season === 'winter' && (
                  <polygon points="0,-16 -12,4 12,4" fill="#FFFFFF" opacity="0.92" />
                )}
              </g>
            ))}

            {/* Seasonal rounded trees (cherry blossom / summer green / maple amber / frosted) */}
            {[
              { x: 356, y: 402, s: 0.95 },
              { x: 324, y: 418, s: 0.74 },
              { x: 1054, y: 396, s: 1.05 },
            ].map((t, idx) => (
              <g key={idx} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
                <rect x="-4" y="18" width="8" height="34" rx="3" fill="#6D4F41" />
                <circle cx="0" cy="4" r="24" fill={palette.treePrimary} />
                <circle cx="-13" cy="11" r="16" fill={palette.treeSecondary} />
                <circle cx="14" cy="12" r="15" fill={palette.treePrimary} />
              </g>
            ))}

            {/* Meadow wildflowers / snow mounds */}
            {[
              [290, 488],
              [340, 474],
              [412, 492],
              [488, 478],
              [640, 486],
              [720, 472],
              [848, 484],
              [920, 474],
            ].map(([fx, fy], idx) => (
              <circle key={idx} cx={fx} cy={fy} r={season === 'winter' ? 3.5 : 2.6} fill={palette.flowerColor} opacity="0.9" />
            ))}
          </svg>
        </div>

        {/* Rich Full-Canvas Seasonal Weather Overlay (Snow / Autumn Leaves / Cherry Petals / Summer Motes & Fireflies) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden rounded-[26px]"
        >
          {season === 'winter' &&
            SNOW_PARTICLES.map((p) => (
              <span
                key={`snow-${p.id}`}
                className="season-ambient-item absolute top-0"
                style={{
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  ['--p-drift' as string]: `${p.drift}px`,
                  ['--p-opacity' as string]: `${p.opacity}`,
                  animation: `season-snow-fall ${p.dur}s linear ${p.delay}s infinite`,
                }}
              >
                {p.variant === 0 ? (
                  <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_1px_2px_rgba(30,52,70,0.28)]">
                    <g stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round">
                      <line x1="12" y1="2" x2="12" y2="22" />
                      <line x1="3.3" y1="7" x2="20.7" y2="17" />
                      <line x1="20.7" y1="7" x2="3.3" y2="17" />
                    </g>
                    <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
                  </svg>
                ) : (
                  <span
                    className="block h-full w-full rounded-full bg-white"
                    style={{
                      boxShadow: '0 0 6px rgba(255,255,255,0.85)',
                      filter: p.variant === 2 ? 'blur(0.8px)' : undefined,
                    }}
                  />
                )}
              </span>
            ))}

          {season === 'autumn' &&
            LEAF_PARTICLES.map((p) => {
              const color = LEAF_COLORS[p.variant];
              return (
                <span
                  key={`leaf-${p.id}`}
                  className="season-ambient-item absolute top-0"
                  style={{
                    left: p.left,
                    width: p.size,
                    height: p.size,
                    ['--p-drift' as string]: `${p.drift}px`,
                    animation: `season-leaf-fall ${p.dur}s ease-in-out ${p.delay}s infinite`,
                  }}
                >
                  {p.variant % 2 === 0 ? (
                    /* Sculpted Maple Leaf */
                    <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_2px_3px_rgba(74,49,40,0.22)]">
                      <path
                        d="M12 2 L14.4 7.8 L20.4 6.6 L16.8 11.8 L21 15.2 L14.8 15.8 L12.8 21.5 L11.2 21.5 L9.2 15.8 L3 15.2 L7.2 11.8 L3.6 6.6 L9.6 7.8 Z"
                        fill={color}
                      />
                    </svg>
                  ) : (
                    /* Sculpted Ginkgo / Elliptic Autumn Leaf */
                    <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_2px_3px_rgba(74,49,40,0.2)]">
                      <path
                        d="M12 3 C18 4 21 10 18 15 C16 18 13.2 19.5 12 21 C10.8 19.5 8 18 6 15 C3 10 6 4 12 3 Z"
                        fill={color}
                      />
                      <line x1="12" y1="5" x2="12" y2="20" stroke="rgba(255,245,230,0.45)" strokeWidth="1.2" />
                    </svg>
                  )}
                </span>
              );
            })}

          {season === 'spring' &&
            PETAL_PARTICLES.map((p) => (
              <span
                key={`petal-${p.id}`}
                className="season-ambient-item absolute top-0"
                style={{
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  ['--p-drift' as string]: `${p.drift}px`,
                  animation: `season-petal-fall ${p.dur}s ease-in-out ${p.delay}s infinite`,
                }}
              >
                {/* Sculpted Sakura Cherry Blossom Petal */}
                <svg viewBox="0 0 20 20" className="h-full w-full drop-shadow-[0_1px_2px_rgba(180,90,115,0.2)]">
                  <path
                    d="M10 18 C4.5 14.5 2.5 9.5 4.8 4.8 C6 2.5 8.5 2.5 10 5.2 C11.5 2.5 14 2.5 15.2 4.8 C17.5 9.5 15.5 14.5 10 18 Z"
                    fill={PETAL_COLORS[p.variant]}
                  />
                </svg>
              </span>
            ))}

          {season === 'summer' &&
            SUMMER_MOTES.map((p) => (
              <span
                key={`summer-${isNight ? 'night' : 'day'}-${p.id}`}
                className="season-ambient-item absolute rounded-full"
                style={{
                  left: p.left,
                  top: p.top,
                  width: isNight ? p.size + 1 : p.size + 2,
                  height: isNight ? p.size + 1 : p.size + 2,
                  backgroundColor: isNight
                    ? p.variant === 0
                      ? '#FDE68A'
                      : '#BEF264'
                    : '#FFFDF2',
                  boxShadow: isNight
                    ? '0 0 12px 3px rgba(253,230,138,0.85)'
                    : '0 0 6px 1px rgba(255,253,242,0.75)',
                  ['--p-drift' as string]: `${p.drift}px`,
                  animation: isNight
                    ? `season-firefly-glow ${p.dur}s ease-in-out ${p.delay}s infinite`
                    : `season-summer-mote ${p.dur + 1.2}s ease-in-out ${p.delay}s infinite`,
                }}
              />
            ))}
        </div>

        {/* Main interactive layout over the scenic background */}
        <div className="relative z-10 grid gap-3 lg:grid-cols-[182px_1fr]">
          {/* LEFT FLOATING FROSTED GLASS SIDEBAR */}
          <aside
            className={`flex flex-col justify-between rounded-[22px] border p-3 backdrop-blur-xl transition-colors duration-500 ${hudGlassClass}`}
          >
            <div>
              {/* Pixel dot-matrix 2027 logo */}
              <div className="mb-3 flex items-center justify-between px-2 pt-1">
                <span className="font-mono text-[20px] font-black tracking-[0.14em] opacity-85">
                  2027
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  style={{
                    background: isNight ? 'rgba(255,255,255,0.12)' : 'rgba(31,59,54,0.1)',
                  }}
                >
                  {palette.label} · {palette.tag}
                </span>
              </div>

              <nav className="grid grid-cols-3 gap-1 sm:grid-cols-5 lg:grid-cols-1">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveNav(item.id)}
                      className={`relative flex cursor-pointer items-center gap-2.5 rounded-full px-3 py-1.5 text-left text-[12px] font-semibold transition ${
                        active
                          ? 'text-white'
                          : isNight
                            ? 'text-white/75 hover:bg-white/10 hover:text-white'
                            : 'text-[#1c332e]/80 hover:bg-black/[0.05] hover:text-[#182b27]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="four-seasons-sidebar-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: palette.accentPill }}
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                      <span className="relative z-10 truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div
              className={`mt-3 hidden rounded-[14px] px-2.5 py-2 text-[10.5px] leading-snug lg:block ${
                isNight ? 'bg-white/8 text-white/70' : 'bg-white/50 text-[#2b423d]/80'
              }`}
            >
              <div className="font-semibold">当前穿搭 · {outfit.name}</div>
              <div className="mt-0.5 opacity-80">点山径上的小人也能换装</div>
            </div>
          </aside>

          {/* RIGHT SCENIC STAGE + TOP HUD + BOTTOM CHECKLIST */}
          <div className="flex flex-col justify-between gap-3">
            {/* Top Header Row: Editorial Greeting + Frosted HUD Controls */}
            <div className="flex flex-col justify-between gap-3 px-1 pt-1 md:flex-row md:items-start">
              {/* Left Editorial Greeting */}
              <div>
                <div className="mb-1.5 inline-flex items-center gap-2 text-[12px] font-medium opacity-80">
                  <button
                    type="button"
                    onClick={() => setDayOffset((d) => d - 1)}
                    aria-label="前一天"
                    className="cursor-pointer rounded-full p-0.5 transition hover:bg-black/10"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="tabular-nums">{dateLabel}</span>
                  <button
                    type="button"
                    onClick={() => setDayOffset((d) => d + 1)}
                    aria-label="后一天"
                    className="cursor-pointer rounded-full p-0.5 transition hover:bg-black/10"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h3
                  className="m-0 text-[34px] leading-[1.06] font-bold tracking-[-0.025em] sm:text-[42px]"
                  style={{ fontFamily: 'Georgia, "Songti SC", "Noto Serif SC", serif' }}
                >
                  {greetingText}
                  <br />
                  Explorer
                </h3>

                <div className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] opacity-85">
                  <span>我的 2027 关键词</span>
                  <button
                    type="button"
                    onClick={() => setKeywordIdx((i) => (i + 1) % KEYWORDS.length)}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold transition ${
                      isNight ? 'bg-white/14 hover:bg-white/22' : 'bg-white/60 hover:bg-white/85'
                    }`}
                  >
                    <span>{KEYWORDS[keywordIdx]}</span>
                    <Pencil className="h-3 w-3 opacity-70" />
                  </button>
                </div>
              </div>

              {/* Right Frosted HUD Stack */}
              <div className="flex flex-col items-start gap-2 md:items-end">
                {/* Gamification Badges */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11.5px] font-semibold backdrop-blur-xl ${hudGlassClass}`}
                  >
                    <Flame className="h-3.5 w-3.5 text-[#E87A35]" />
                    连续 <NumberFlow value={streakDays} locales="en-US" /> 天
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11.5px] font-semibold tabular-nums backdrop-blur-xl ${hudGlassClass}`}
                  >
                    <NumberFlow value={totalPoints} locales="en-US" /> 积分
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11.5px] font-semibold backdrop-blur-xl ${hudGlassClass}`}
                  >
                    11 级
                  </span>
                </div>

                {/* Progress Ring Card */}
                <div
                  className={`flex items-center gap-3 rounded-[20px] border px-3.5 py-2 backdrop-blur-xl ${hudGlassClass}`}
                >
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                    <svg viewBox="0 0 40 40" className="h-10 w-10 -rotate-90">
                      <circle
                        cx="20"
                        cy="20"
                        r="16"
                        fill="none"
                        stroke={isNight ? 'rgba(255,255,255,0.16)' : 'rgba(26,46,42,0.12)'}
                        strokeWidth="3.5"
                      />
                      <motion.circle
                        cx="20"
                        cy="20"
                        r="16"
                        fill="none"
                        stroke={isNight ? '#8FD4B6' : palette.accentPill}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray={100.5}
                        animate={{ strokeDashoffset: 100.5 * (1 - stop.pct / 100) }}
                        transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                      />
                    </svg>
                    <span className="absolute font-mono text-[10px] font-bold tabular-nums">
                      {stop.pct}%
                    </span>
                  </div>
                  <div className="text-[11.5px] leading-snug">
                    <div className="font-bold">
                      已完成 {completedCount} / {INITIAL_QUESTS.length}
                    </div>
                    <div className="opacity-75">
                      {completedCount === INITIAL_QUESTS.length
                        ? '已登顶今日山峰 🎉'
                        : `再完成 ${INITIAL_QUESTS.length - completedCount} 项就到山顶`}
                    </div>
                  </div>
                </div>

                {/* Season + Time-of-Day + Outfit Pill Bar */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {/* 4 Seasons */}
                  <div
                    className={`inline-flex items-center gap-0.5 rounded-full border p-1 backdrop-blur-xl ${hudGlassClass}`}
                  >
                    {(['spring', 'summer', 'autumn', 'winter'] as SeasonId[]).map((sId) => {
                      const act = season === sId;
                      return (
                        <button
                          key={sId}
                          type="button"
                          onClick={() => handleSelectSeason(sId)}
                          className={`relative cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                            act ? 'text-white' : 'opacity-75 hover:opacity-100'
                          }`}
                        >
                          {act && (
                            <motion.span
                              layoutId="four-seasons-season-pill"
                              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                              className="absolute inset-0 rounded-full"
                              style={{ backgroundColor: SEASONS[sId].accentPill }}
                            />
                          )}
                          <span className="relative z-10">{SEASONS[sId].label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Time of day */}
                  <div
                    className={`inline-flex items-center gap-0.5 rounded-full border p-1 backdrop-blur-xl ${hudGlassClass}`}
                  >
                    {(
                      [
                        { id: 'auto', label: '自动', icon: null },
                        { id: 'sunrise', label: '日出', icon: Sunrise },
                        { id: 'noon', label: '正午', icon: Sun },
                        { id: 'sunset', label: '落日', icon: Sunset },
                        { id: 'night', label: '夜晚', icon: Moon },
                      ] as const
                    ).map((t) => {
                      const act = timeMode === t.id;
                      const Icon = t.icon;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          title={t.label}
                          onClick={() => setTimeMode(t.id)}
                          className={`relative inline-flex h-6 cursor-pointer items-center justify-center rounded-full px-2 text-[11px] font-semibold transition ${
                            act ? 'text-white' : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          {act && (
                            <motion.span
                              layoutId="four-seasons-time-pill"
                              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                              className="absolute inset-0 rounded-full"
                              style={{ backgroundColor: palette.accentPill }}
                            />
                          )}
                          <span className="relative z-10 inline-flex items-center">
                            {Icon ? <Icon className="h-3.5 w-3.5" /> : t.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dress-up trigger */}
                  <button
                    type="button"
                    onClick={handleCycleOutfit}
                    className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-3 text-[11px] font-semibold backdrop-blur-xl transition active:scale-95 ${hudGlassClass}`}
                  >
                    <Shirt className="h-3.5 w-3.5" />
                    <span>变装</span>
                  </button>
                </div>
              </div>
            </div>

            {/* INTERACTIVE MOUNTAIN TRAIL & CLIMBING HIKER STAGE */}
            <div className="relative h-[220px] w-full sm:h-[250px]">
              <svg
                viewBox="0 0 840 390"
                className="h-full w-full overflow-visible"
                aria-label="四季山径攀登进度图"
              >
                {/* Dotted hiking trail winding up the central peak */}
                <path
                  d="M 312 344 C 402 356, 438 314, 404 274 C 366 236, 286 244, 320 204 C 354 164, 396 160, 356 102"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeDasharray="6 8"
                  strokeLinecap="round"
                  opacity="0.92"
                />

                {/* Camp tent at 0% base */}
                <g transform="translate(242, 332)">
                  <polygon points="0,26 18,0 38,26" fill="#B389C4" />
                  <polygon points="18,0 38,26 24,26" fill="#8B639C" />
                  <polygon points="14,26 19,12 24,26" fill="#4B3457" />
                </g>

                {/* Milestone flags */}
                {TRAIL_STOPS.slice(1).map((pt, idx) => {
                  const reached = completedCount >= idx + 1;
                  const isSummit = idx === 2;
                  return (
                    <g key={pt.pct} transform={`translate(${pt.x}, ${pt.y})`}>
                      <line
                        x1="0"
                        y1="4"
                        x2="0"
                        y2={isSummit ? -32 : -22}
                        stroke={reached ? '#1F3B36' : '#536864'}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <polygon
                        points={
                          isSummit ? '0,-32 22,-24 0,-16' : '0,-22 15,-16 0,-10'
                        }
                        fill={reached ? '#F5B041' : '#FFFFFF'}
                        opacity={reached ? 1 : 0.92}
                      />
                    </g>
                  );
                })}

                {/* Animated Hiker Character (clickable to change outfit!) */}
                <motion.g
                  animate={{ x: stop.x, y: stop.y }}
                  transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                  onClick={handleCycleOutfit}
                  className="cursor-pointer"
                >
                  {/* Floating % badge above hiker */}
                  <g transform="translate(0, -64)">
                    <rect
                      x="-22"
                      y="-14"
                      width="44"
                      height="22"
                      rx="11"
                      fill="#FFFFFF"
                      opacity="0.95"
                    />
                    <text
                      x="0"
                      y="1"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#1B2E2A"
                      fontFamily="ui-monospace, monospace"
                    >
                      {stop.pct}%
                    </text>
                  </g>

                  {/* Ground shadow */}
                  <ellipse cx="0" cy="14" rx="14" ry="4" fill="#182B27" opacity="0.22" />

                  {/* Backpack */}
                  <rect
                    x="-17"
                    y="-22"
                    width="13"
                    height="20"
                    rx="5"
                    fill={outfit.packColor}
                  />

                  {/* Legs */}
                  <line x1="-4" y1="-2" x2="-6" y2="11" stroke="#36484A" strokeWidth="4" strokeLinecap="round" />
                  <line x1="5" y1="-2" x2="7" y2="11" stroke="#36484A" strokeWidth="4" strokeLinecap="round" />

                  {/* Walking stick */}
                  <line x1="15" y1="-12" x2="19" y2="12" stroke="#6E4E3A" strokeWidth="2.4" strokeLinecap="round" />

                  {/* Jacket / Torso */}
                  <rect
                    x="-9"
                    y="-22"
                    width="19"
                    height="22"
                    rx="7"
                    fill={outfit.jacketColor}
                  />

                  {/* Optional scarf */}
                  {outfit.scarfColor && (
                    <g>
                      <rect x="-9" y="-23" width="19" height="5" rx="2.5" fill={outfit.scarfColor} />
                      <path d="M5 -20 L11 -11 L7 -9 L2 -18 Z" fill={outfit.scarfColor} />
                    </g>
                  )}

                  {/* Head */}
                  <circle cx="0" cy="-32" r="10.5" fill="#FDE0C6" />
                  {/* Eyes & smile */}
                  <circle cx="-3" cy="-32" r="1.4" fill="#2A2624" />
                  <circle cx="4" cy="-32" r="1.4" fill="#2A2624" />
                  <path d="M-1 -28 Q1 -26.5 3 -28" fill="none" stroke="#9C5E4E" strokeWidth="1.2" strokeLinecap="round" />

                  {/* Outfit Hats */}
                  {outfit.hatStyle === 'straw' && (
                    <g>
                      <ellipse cx="0" cy="-40" rx="17" ry="4.2" fill={outfit.hatColor} />
                      <path d="M-10 -40 Q0 -52 10 -40 Z" fill={outfit.hatColor} />
                      <rect x="-9" y="-42.5" width="18" height="2.6" rx="1.2" fill={outfit.hatBand} />
                    </g>
                  )}
                  {outfit.hatStyle === 'cap' && (
                    <g>
                      <path d="M-10 -38 Q0 -50 10 -38 Z" fill={outfit.hatColor} />
                      <path d="M2 -39 L16 -37 L13 -34 L1 -36 Z" fill={outfit.hatColor} />
                      <circle cx="0" cy="-45" r="2" fill={outfit.hatBand} />
                    </g>
                  )}
                  {outfit.hatStyle === 'beanie' && (
                    <g>
                      <path d="M-10 -37 Q0 -52 10 -37 Z" fill={outfit.hatColor} />
                      <rect x="-11" y="-40" width="22" height="4.5" rx="2.2" fill={outfit.hatBand} />
                      <circle cx="0" cy="-48" r="3.4" fill={outfit.hatBand} />
                    </g>
                  )}
                  {outfit.hatStyle === 'hood' && (
                    <g>
                      <path d="M-12 -32 Q-12 -49 0 -49 Q12 -49 12 -32 L9 -37 Q0 -45 -9 -37 Z" fill={outfit.hatColor} />
                      <path d="M-9 -37 Q0 -45 9 -37" fill="none" stroke={outfit.hatBand} strokeWidth="2" />
                    </g>
                  )}
                </motion.g>
              </svg>
            </div>

            {/* BOTTOM FROSTED GLASS CHECKLIST / REVIEW BAR */}
            <div
              className={`rounded-[22px] border p-3.5 backdrop-blur-xl transition-colors duration-500 sm:p-4 ${hudGlassClass}`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 opacity-75" />
                  <span className="text-[14px] font-bold">{activeNavMeta.label} · 攀登清单</span>
                  <span className="hidden text-[11.5px] opacity-70 sm:inline">
                    {activeNavMeta.subtitle}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {completedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setDoneIds([])}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                        isNight ? 'bg-white/10 hover:bg-white/18' : 'bg-black/[0.06] hover:bg-black/[0.11]'
                      }`}
                    >
                      <RotateCcw className="h-3 w-3" /> 重置
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const nextUndone = INITIAL_QUESTS.find((q) => !doneIds.includes(q.id));
                      if (nextUndone) {
                        handleToggleQuest(nextUndone);
                      } else {
                        setDoneIds([]);
                        toast('已开启新一轮攀登');
                      }
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1 text-[11.5px] font-semibold text-white transition active:scale-95"
                    style={{ backgroundColor: palette.accentPill }}
                  >
                    <Sparkles className="h-3 w-3" />
                    {completedCount === INITIAL_QUESTS.length ? '再来一程' : '完成下一项'}
                  </button>
                </div>
              </div>

              <div className="grid gap-2 md:grid-cols-3">
                {INITIAL_QUESTS.map((quest) => {
                  const done = doneIds.includes(quest.id);
                  return (
                    <button
                      key={quest.id}
                      type="button"
                      onClick={() => handleToggleQuest(quest)}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-[14px] border p-2.5 text-left transition ${
                        done
                          ? isNight
                            ? 'border-emerald-300/35 bg-emerald-400/14'
                            : 'border-[#1F3B36]/25 bg-white/85'
                          : isNight
                            ? 'border-white/12 bg-white/6 hover:bg-white/12'
                            : 'border-white/75 bg-white/55 hover:bg-white/80'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border transition ${
                          done
                            ? 'border-transparent text-white'
                            : isNight
                              ? 'border-white/35'
                              : 'border-[#1F3B36]/35'
                        }`}
                        style={{ backgroundColor: done ? palette.accentPill : 'transparent' }}
                      >
                        {done && <Check className="h-3 w-3" />}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`text-[12.5px] font-semibold leading-snug ${
                            done ? 'line-through opacity-65' : ''
                          }`}
                        >
                          {quest.title}
                        </div>
                        <div className="mt-0.5 text-[10.5px] opacity-65">{quest.meta}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppleReveal>
  );
}
