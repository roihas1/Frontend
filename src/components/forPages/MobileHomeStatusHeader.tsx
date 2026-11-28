import React from "react";
import { Skeleton } from "@mui/material";
import HomeLeagueStandingsPreview from "./HomeLeagueStandingsPreview";

interface MobileHomeStatusHeaderProps {
  missingSeriesPicks: number;
  totalSeriesPoints: number;
  nextSeriesStartLabel: string | null;
  showSeriesStatus: boolean;
  hasPlayoffStages: boolean;
  showChampCta: boolean;
  isChampLoading: boolean;
  needsChampionGuess: boolean;
  champAriaExpanded: boolean;
  onOpenChampions: () => void;
  championsEmptyState?: React.ReactNode;
}

function formatStatusLine({
  missingSeriesPicks,
  totalSeriesPoints,
  nextSeriesStartLabel,
}: {
  missingSeriesPicks: number;
  totalSeriesPoints: number;
  nextSeriesStartLabel: string | null;
}): { primary: string; primaryTone: "urgent" | "ok"; rest: string } {
  const next =
    nextSeriesStartLabel != null
      ? `Next tip ${nextSeriesStartLabel}`
      : "No upcoming tips";
  const points = `${totalSeriesPoints} series pts`;

  if (missingSeriesPicks > 0) {
    const pickWord = missingSeriesPicks === 1 ? "pick" : "picks";
    return {
      primary: `${missingSeriesPicks} ${pickWord} left`,
      primaryTone: "urgent",
      rest: `${next} · ${points}`,
    };
  }

  return {
    primary: "All caught up",
    primaryTone: "ok",
    rest: `${next} · ${points}`,
  };
}

/**
 * Unified mobile home topper: standings + one status line + champion CTA.
 */
const MobileHomeStatusHeader: React.FC<MobileHomeStatusHeaderProps> = ({
  missingSeriesPicks,
  totalSeriesPoints,
  nextSeriesStartLabel,
  showSeriesStatus,
  hasPlayoffStages,
  showChampCta,
  isChampLoading,
  needsChampionGuess,
  champAriaExpanded,
  onOpenChampions,
  championsEmptyState,
}) => {
  const status = formatStatusLine({
    missingSeriesPicks,
    totalSeriesPoints,
    nextSeriesStartLabel,
  });

  return (
    <section
      className="mb-4 rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden"
      aria-label="Your status"
    >
      <HomeLeagueStandingsPreview variant="mobile" embedded />

      {showSeriesStatus && (
        <p
          className="px-3 py-2.5 text-sm text-gray-600 border-t border-gray-100 leading-snug"
          aria-live="polite"
          aria-atomic="true"
        >
          <span
            className={
              status.primaryTone === "urgent"
                ? "font-semibold text-amber-800"
                : "font-semibold text-emerald-700"
            }
          >
            {status.primary}
          </span>
          <span className="text-gray-400" aria-hidden>
            {" "}
            ·{" "}
          </span>
          <span>{status.rest}</span>
        </p>
      )}

      {hasPlayoffStages ? (
        showChampCta && (
          <div className="px-3 pb-3 pt-1 border-t border-gray-100">
            {isChampLoading ? (
              <Skeleton
                variant="rounded"
                height={44}
                sx={{ width: "100%", borderRadius: "12px" }}
              />
            ) : needsChampionGuess ? (
              <button
                type="button"
                aria-expanded={champAriaExpanded}
                onClick={onOpenChampions}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-bold rounded-xl bg-colors-nba-yellow text-black shadow-sm ring-1 ring-yellow-500/30 animate-scale-pulse motion-reduce:animate-none active:scale-[0.98]"
              >
                Guess the Champions
              </button>
            ) : (
              <button
                type="button"
                aria-expanded={champAriaExpanded}
                onClick={onOpenChampions}
                className="flex w-full min-h-[44px] items-center justify-center rounded-full border-2 border-colors-nba-blue bg-white px-4 py-2 text-sm font-semibold tracking-wide text-colors-nba-blue shadow-[0_1px_0_rgba(29,66,138,0.08)] transition-transform duration-150 active:scale-[0.98] active:bg-colors-nba-blue/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-colors-nba-blue"
              >
                View champion picks
              </button>
            )}
          </div>
        )
      ) : (
        championsEmptyState != null && (
          <div className="px-3 pb-3 pt-1 border-t border-gray-100">
            {championsEmptyState}
          </div>
        )
      )}
    </section>
  );
};

export default MobileHomeStatusHeader;
