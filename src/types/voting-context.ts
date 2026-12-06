import type { Destination } from "./voting-destination";

export interface VotingContextType {
  destinations: Destination[];
  totalVotes: number;
  leaderboardModalOpen: boolean;
  setLeaderboardModalOpen(open: boolean): void;
  rulesModalOpen: boolean;
  setRulesModalOpen(open: boolean): void;
}
