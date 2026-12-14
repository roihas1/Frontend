import React from "react";

export type MobileConferenceTabId = "west" | "east";

export interface MobileConferenceTab {
  id: MobileConferenceTabId;
  label: string;
  /** Number of open picks the user hasn't made in this tab. */
  missingCount: number;
}

interface MobileConferenceTabsProps {
  tabs: MobileConferenceTab[];
  activeId: MobileConferenceTabId;
  onChange: (id: MobileConferenceTabId) => void;
}

const getPanelId = (id: MobileConferenceTabId) => `home-conference-panel-${id}`;
const getTabId = (id: MobileConferenceTabId) => `home-conference-tab-${id}`;

/**
 * Segmented West / East switcher for the mobile home series list.
 * NBA Finals series are not a tab; HomePage renders them above this bar.
 */
const MobileConferenceTabs: React.FC<MobileConferenceTabsProps> = ({
  tabs,
  activeId,
  onChange,
}) => {
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(index + delta + tabs.length) % tabs.length];
    onChange(next.id);
    document.getElementById(getTabId(next.id))?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Conference"
      className="mb-4 flex gap-1 rounded-xl bg-gray-200/70 p-1"
    >
      {tabs.map((tab, index) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            id={getTabId(tab.id)}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={getPanelId(tab.id)}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`relative flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-colors-nba-blue ${
              isActive
                ? "bg-white text-colors-nba-blue shadow-sm"
                : "text-gray-600 active:bg-white/60"
            }`}
          >
            {tab.label}
            {tab.missingCount > 0 && (
              <span
                className="inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-amber-100 px-1.5 text-[11px] font-bold leading-5 text-amber-800"
                aria-label={`${tab.missingCount} picks left`}
              >
                {tab.missingCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default MobileConferenceTabs;
