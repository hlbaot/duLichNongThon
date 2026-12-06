"use client";

import dynamic from "next/dynamic";

const LeaderboardModal = dynamic(
  () => import("@/components/leaderboard-modal").then((m) => m.LeaderboardModal),
  { ssr: false }
);

const RulesModal = dynamic(
  () => import("@/components/rules-modal").then((m) => m.RulesModal),
  { ssr: false }
);

export function GlobalModals() {
  return (
    <>
      <LeaderboardModal />
      <RulesModal />
    </>
  );
}
