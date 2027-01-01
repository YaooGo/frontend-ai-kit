import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import NumberFlow from '@number-flow/react';
import { useReward, confetti } from 'react-rewards';
import { toast } from 'sonner';

const REPO_SLUG = 'YaooGo/frontend-ai-kit';
const REPO_URL = `https://github.com/${REPO_SLUG}`;
const CACHE_KEY = 'frontend-ai-kit:gh-stars-v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

interface CachedStars {
  count: number;
  ts: number;
}

function readCachedStars(): number | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedStars;
    if (typeof parsed.count === 'number' && Date.now() - parsed.ts < CACHE_TTL_MS) {
      return parsed.count;
    }
  } catch {
    // ignore storage failures
  }
  return null;
}

function writeCachedStars(count: number) {
  try {
    const payload: CachedStars = { count, ts: Date.now() };
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage failures
  }
}

interface GitHubStarButtonProps {
  darkMode: boolean;
}

export function GitHubStarButton({ darkMode }: GitHubStarButtonProps) {
  const [stars, setStars] = useState<number | null>(() => readCachedStars());
  const rewardRef = useRef<HTMLSpanElement>(null);

  const { reward: burstStar } = useReward(rewardRef, confetti, {
    count: 26,
    spread: 54,
    colors: ['#f5b041', '#fbbf24', '#fde68a', '#ffffff', '#a1a1aa'],
  });

  useEffect(() => {
    if (stars !== null) return;
    let active = true;
    const controller = new AbortController();

    fetch(`https://api.github.com/repos/${REPO_SLUG}`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { stargazers_count?: unknown } | null) => {
        if (!active || !data || typeof data.stargazers_count !== 'number') return;
        setStars(data.stargazers_count);
        writeCachedStars(data.stargazers_count);
      })
      .catch(() => {
        // graceful silent fallback on rate-limit / offline
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [stars]);

  const handleClick = () => {
    burstStar();
    toast.success('感谢点 Star 支持', {
      description: '已打开 GitHub 仓库，点击页面右上角 ★ Star 即可收藏',
    });
  };

  const hasCount = stars !== null && stars > 0;
  const compactCount =
    hasCount && stars >= 1000 ? `${(stars / 1000).toFixed(1).replace(/\.0$/, '')}k` : null;

  return (
    <a
      href={REPO_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="前往 GitHub 给 Frontend AI Kit 点 Star"
      title="去 GitHub 点个 Star 支持一下"
      className={`group relative inline-flex h-7 items-center gap-1.5 rounded-full text-[11.5px] font-semibold tracking-[-0.01em] no-underline transition-all duration-200 active:scale-[0.97] ${
        hasCount ? 'pl-2.5 pr-1.5' : 'px-3'
      } ${
        darkMode
          ? 'bg-white text-[#1d1d1f] shadow-[0_1px_3px_rgba(0,0,0,0.28)] hover:bg-[#efeff2]'
          : 'bg-[#1d1d1f] text-white shadow-[0_1px_2px_rgba(0,0,0,0.14)] hover:bg-[#2e2e33]'
      }`}
    >
      <span ref={rewardRef} className="pointer-events-none absolute left-1/2 top-1/2" />

      {/* GitHub Octocat mark */}
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 fill-current opacity-90"
      >
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>

      <span
        className={`h-3 w-px shrink-0 ${darkMode ? 'bg-black/15' : 'bg-white/20'}`}
        aria-hidden="true"
      />

      <Star
        className={`h-3 w-3 shrink-0 transition-transform duration-200 ease-out group-hover:-rotate-12 group-hover:scale-115 ${
          darkMode
            ? 'fill-[#f5a623] text-[#d9870c]'
            : 'fill-[#f5b041] text-[#f5b041]'
        }`}
      />

      <span>Star</span>

      {hasCount && (
        <span
          className={`ml-0.5 inline-flex h-[18px] min-w-[20px] items-center justify-center rounded-full px-1.5 font-mono text-[10px] font-semibold leading-none tabular-nums ${
            darkMode ? 'bg-black/[0.08] text-[#1d1d1f]/80' : 'bg-white/15 text-white/90'
          }`}
        >
          {compactCount ? (
            compactCount
          ) : (
            <NumberFlow value={stars} locales="en-US" />
          )}
        </span>
      )}
    </a>
  );
}
