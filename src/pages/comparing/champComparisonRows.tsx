import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import { nbaTeamsNicknamesReversed } from "../../components/forPages/championsInput/championsInputTeams";
import {
  UserAllStagesChampGuessesMap,
  UserChampGuessesMap,
} from "./useComparingPageModel";

type TeamGuess = {
  conference: string;
  team1?: string;
  team2?: string;
  team1Relation?: { name?: string | null } | null;
  team2Relation?: { name?: string | null } | null;
};

type ChampGuess = {
  conferenceFinalGuesses: TeamGuess[];
  championTeamGuesses: {
    team?: string;
    teamRelation?: { name?: string | null } | null;
  }[];
  mvpGuesses: { player: string }[];
};

function nick(team?: string) {
  if (!team) return "- No guess -";
  return nbaTeamsNicknamesReversed[team] ?? team;
}

function resolveTeamName(
  team?: string,
  relation?: { name?: string | null } | null,
) {
  return relation?.name ?? team;
}

function getTeamsByConference(
  guessData: ChampGuess | undefined,
  conference: string,
) {
  const g = guessData?.conferenceFinalGuesses?.find(
    (x) => x.conference === conference,
  );
  return g
    ? {
        team1: resolveTeamName(g.team1, g.team1Relation),
        team2: resolveTeamName(g.team2, g.team2Relation),
      }
    : null;
}

type RowDef = {
  label: string;
  actual: string;
  getUserCell: (
    guessData: ChampGuess | undefined,
  ) => { text: string; highlight: boolean };
};

function rowsForStage(stage: string): RowDef[] {
  const base: RowDef[] = [
    {
      label: "Champion",
      actual: "—",
      getUserCell: (g) => {
        const guesses = g?.championTeamGuesses;
        return {
          text:
            guesses && guesses.length > 0
              ? resolveTeamName(guesses[0].team, guesses[0].teamRelation) ??
                "- No guess -"
              : "- No guess -",
          highlight: false,
        };
      },
    },
    {
      label: "MVP",
      actual: "—",
      getUserCell: (g) => {
        const guesses = g?.mvpGuesses;
        return {
          text:
            guesses && guesses.length > 0
              ? guesses[0].player
              : "- No guess -",
          highlight: false,
        };
      },
    },
  ];

  if (stage.toLowerCase() !== "before playoffs") {
    return base;
  }

  return [
    ...base,
    {
      label: "East (T1 / T2)",
      actual: "—",
      getUserCell: (g) => {
        const t = getTeamsByConference(g, "East");
        return {
          text: t
            ? `${nick(t.team1)} / ${nick(t.team2)}`
            : "- No guess -",
          highlight: false,
        };
      },
    },
    {
      label: "West (T1 / T2)",
      actual: "—",
      getUserCell: (g) => {
        const t = getTeamsByConference(g, "West");
        return {
          text: t
            ? `${nick(t.team1)} / ${nick(t.team2)}`
            : "- No guess -",
          highlight: false,
        };
      },
    },
    {
      label: "Finals (T1 / T2)",
      actual: "—",
      getUserCell: (g) => {
        const t = getTeamsByConference(g, "Finals");
        return {
          text: t
            ? `${nick(t.team1)} / ${nick(t.team2)}`
            : "- No guess -",
          highlight: false,
        };
      },
    },
  ];
}

export function ChampComparisonRows({
  stage,
  userChampGuesses,
  selectedUserIds,
  userShortNames,
}: {
  stage: string;
  userChampGuesses: UserChampGuessesMap | undefined;
  selectedUserIds: string[];
  userShortNames: Record<string, string>;
}) {
  const rows = rowsForStage(stage);

  return (
    <Box sx={{ px: 1, pb: 4 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: `minmax(80px,1fr) minmax(48px,0.5fr) repeat(${Math.max(
            selectedUserIds.length,
            1,
          )}, minmax(0,1fr))`,
          gap: 0.5,
          alignItems: "stretch",
        }}
      >
        <Typography variant="caption" fontWeight={600} sx={{ p: 0.5 }}>
          Prop
        </Typography>
        <Typography variant="caption" fontWeight={600} sx={{ p: 0.5 }}>
          Actual
        </Typography>
        {selectedUserIds.map((id) => (
          <Typography
            key={id}
            variant="caption"
            fontWeight={600}
            sx={{ p: 0.5, textAlign: "center" }}
            noWrap
          >
            {userShortNames[id] ?? id}
          </Typography>
        ))}

        {rows.map((row, i) => (
          <React.Fragment key={`champ-${i}`}>
            <Paper
              variant="outlined"
              sx={{ p: 0.75, display: "flex", alignItems: "center" }}
            >
              <Typography variant="caption" sx={{ lineHeight: 1.2 }}>
                {row.label}
              </Typography>
            </Paper>
            <Paper
              variant="outlined"
              sx={{
                p: 0.75,
                bgcolor: "rgba(107, 144, 225, 0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography variant="caption" textAlign="center">
                {row.actual}
              </Typography>
            </Paper>
            {selectedUserIds.map((uid) => {
              const g = userChampGuesses?.[uid] as ChampGuess | undefined;
              const cell = row.getUserCell(g);
              return (
                <Paper
                  key={uid}
                  variant="outlined"
                  sx={{
                    p: 0.75,
                    bgcolor: cell.highlight ? "#ccffcc" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="caption" textAlign="center">
                    {cell.text}
                  </Typography>
                </Paper>
              );
            })}
          </React.Fragment>
        ))}
      </Box>
    </Box>
  );
}

const STAGE_TITLES: Record<string, string> = {
  "before playoffs": "Before playoffs",
  "round 1": "After Round 1",
  "round 2": "After Round 2",
};

function stageTitle(stage: string): string {
  return STAGE_TITLES[stage.toLowerCase()] ?? stage;
}

/** Champion bets of every given stage, one block per stage, for the selected users. */
export function AllStagesChampComparison({
  stages,
  guessesByUser,
  selectedUserIds,
  userShortNames,
  championPointsByUser,
}: {
  stages: string[];
  guessesByUser: UserAllStagesChampGuessesMap;
  selectedUserIds: string[];
  userShortNames: Record<string, string>;
  /** Total champion points per user (stored only as a total, not per stage). */
  championPointsByUser: Record<string, number>;
}) {
  if (stages.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ px: 2, py: 2 }}>
        No champion bets to compare yet.
      </Typography>
    );
  }

  return (
    <Box>
      <Box
        sx={{
          px: 1,
          pb: 2,
          display: "grid",
          gridTemplateColumns: `minmax(80px,1fr) minmax(48px,0.5fr) repeat(${Math.max(
            selectedUserIds.length,
            1,
          )}, minmax(0,1fr))`,
          gap: 0.5,
        }}
      >
        <Paper
          variant="outlined"
          sx={{ p: 0.75, display: "flex", alignItems: "center", gridColumn: "span 2" }}
        >
          <Typography variant="caption" fontWeight={700} sx={{ lineHeight: 1.2 }}>
            Champion points (all stages)
          </Typography>
        </Paper>
        {selectedUserIds.map((uid) => (
          <Paper
            key={uid}
            variant="outlined"
            sx={{
              p: 0.75,
              bgcolor: "rgba(29, 66, 138, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="caption" fontWeight={700} textAlign="center">
              {userShortNames[uid] ?? uid}: {championPointsByUser[uid] ?? 0} Pts
            </Typography>
          </Paper>
        ))}
      </Box>
      {stages.map((stage) => {
        const userChampGuesses: UserChampGuessesMap = {};
        for (const userId of selectedUserIds) {
          const guesses = guessesByUser[userId]?.[stage];
          if (guesses) userChampGuesses[userId] = guesses;
        }
        return (
          <Box key={stage} sx={{ mb: 1 }}>
            <Typography
              variant="subtitle2"
              fontWeight={700}
              sx={{ px: 1, pb: 0.5, color: "#1D428A" }}
            >
              {stageTitle(stage)}
            </Typography>
            <ChampComparisonRows
              stage={stage}
              userChampGuesses={userChampGuesses}
              selectedUserIds={selectedUserIds}
              userShortNames={userShortNames}
            />
          </Box>
        );
      })}
    </Box>
  );
}
