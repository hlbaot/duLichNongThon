"use client";

import { Sparkles, Trophy } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";
import type { Destination } from "@/types/voting-destination";

export function DestinationDetailVote({
  destination,
}: {
  destination: Destination;
}) {
  const count = useCountUp(destination.votes, { start: true, duration: 850 });

  return (
    <div className="profile-vote-card">
      <div className="profile-vote-header">
        <div className="profile-vote-badge">BÌNH CHỌN CỘNG ĐỒNG</div>
        <span className="profile-vote-status-tag">
          <Sparkles size={11} className="text-amber-500" />
          <span>Đã chốt</span>
        </span>
      </div>

      <div className="profile-vote-stat-box !mb-0">
        <div className="profile-vote-stat-main">
          <span className="profile-vote-label">LƯỢT BÌNH CHỌN</span>
          <div className="profile-vote-count-row">
            <strong className="profile-vote-count" aria-label={destination.votes.toLocaleString("vi-VN")}>
              {count.toLocaleString("vi-VN")}
            </strong>
            <span className="profile-vote-unit">phiếu</span>
          </div>
        </div>

        <div className="profile-vote-rank-pill">
          <Trophy size={13} className="text-amber-600 shrink-0" />
          <span>Hạng #{destination.rank}</span>
        </div>
      </div>
    </div>
  );
}
