"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { VotingContextType } from "@/types/voting-context";

const VotingContext = createContext<VotingContextType | null>(null);

export function VotingProvider({
  children,
  destinations,
  totalVotes,
}: Pick<VotingContextType, "destinations" | "totalVotes"> & { children: ReactNode }) {
  const [leaderboardModalOpen, setLeaderboardModalOpen] = useState(false);
  const [rulesModalOpen, setRulesModalOpen] = useState(false);

  return (
    <VotingContext.Provider value={{
      destinations,
      totalVotes,
      leaderboardModalOpen,
      setLeaderboardModalOpen,
      rulesModalOpen,
      setRulesModalOpen,
    }}>
      {children}
    </VotingContext.Provider>
  );
}

export function useVoting() {
  const value = useContext(VotingContext);
  if (!value) throw new Error("useVoting phải được dùng bên trong VotingProvider.");
  return value;
}
