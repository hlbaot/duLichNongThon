import mediaLinks from "../../public/destination-media.json";
import results from "@/data/contest-results.json";
import { toVotingDestination } from "@/data/destinations";
import { withOfficialDestinationDetail } from "@/lib/destination-display";
import type { DestinationMedia, GetDestinationResponse } from "@/types/api/destinations";
import type { GetRankingsResponse, RankingCountsResponse } from "@/types/api/rankings";

type ContestResult = Omit<GetDestinationResponse, "thumbnailUrl" | "media"> & { voteCount: number };

const mediaByCode = mediaLinks as Record<string, DestinationMedia[]>;

const entries = (results as readonly ContestResult[]).map(({ voteCount, ...raw }) => {
  const media = mediaByCode[raw.contestCode ?? ""] ?? [];
  const thumbnailUrl = media.find(item => item.mediaType === "IMAGE")?.mediaUrl ?? null;
  const destination = withOfficialDestinationDetail({ ...raw, thumbnailUrl, media });
  const { id, contestCode, shortTitle, title, slug, brief, province, displayOrder } = destination;
  return {
    destination,
    summary: { id, contestCode, shortTitle, title, slug, brief, province, thumbnailUrl, displayOrder },
    voteCount,
  };
});

const bySlug = new Map(entries.map(({ destination }) => [destination.slug, destination]));
const byId = new Map(entries.map(({ destination }) => [destination.id.toLowerCase(), destination]));

export function findContestDestination(slugOrId: string) {
  const key = slugOrId.trim();
  return bySlug.get(key) ?? byId.get(key.toLowerCase());
}

export const contestDestinations = entries.map(entry => entry.summary);

const items = entries
  .map(({ summary, voteCount }) => ({ ...summary, voteCount }))
  .sort((a, b) => b.voteCount - a.voteCount || a.displayOrder - b.displayOrder || a.id.localeCompare(b.id))
  .map((destination, index) => ({ ...destination, rank: index + 1 }));

export const contestRankings: GetRankingsResponse = {
  items,
  totalVotes: items.reduce((total, item) => total + item.voteCount, 0),
  totalDestinations: items.length,
};

export const contestRankingCounts: RankingCountsResponse = {
  totalVotes: contestRankings.totalVotes,
  totalDestinations: contestRankings.totalDestinations,
  items: items.map(({ id, rank, voteCount }) => ({ id, rank, voteCount })),
};

export const contestVotingDestinations = items.map(toVotingDestination);
