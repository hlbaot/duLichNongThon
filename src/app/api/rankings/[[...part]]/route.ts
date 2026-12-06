import { NextResponse } from "next/server";
import { contestRankingCounts, contestRankings } from "@/lib/contest-results";

export async function GET(_request: Request, { params }: { params: Promise<{ part?: string[] }> }) {
  const { part = [] } = await params;
  if (part.length === 0) return NextResponse.json(contestRankings);
  if (part.length === 1 && part[0] === "counts") return NextResponse.json(contestRankingCounts);
  return NextResponse.json({ message: "Không tìm thấy dữ liệu xếp hạng." }, { status: 404 });
}
