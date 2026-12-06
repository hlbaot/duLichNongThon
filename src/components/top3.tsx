"use client";

import { ArrowUpRight } from "lucide-react";
import { useVoting } from "@/context/voting-context";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getTopDestinations } from "@/lib/rankings";
import { TopRankCard } from "./top-rank-card";

export function Top3Leaderboard() {
  const { destinations, setLeaderboardModalOpen } = useVoting();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: .2, once: true });
  const reduced = useReducedMotion();
  const top3 = getTopDestinations(destinations);
  const play = inView || reduced;
  const classicPodium = top3.length === 3;

  return <section id="leaderboard" className={`ranking-section premium-ranking ${play ? "ranking-playing" : ""}`}>
    <div className="ranking-spotlight" aria-hidden="true" /><div className="ranking-halo" aria-hidden="true" />
    <div className="site-container">
      <div ref={ref} className="section-heading ranking-intro !justify-center text-center">
        <div className="mx-auto flex flex-col items-center text-center">
          <p className="eyebrow">BẢNG XẾP HẠNG · TOP 3</p>
          <h2>Những điểm đến<br /><em>được yêu thích nhất</em></h2>
        </div>
      </div>

      <p className="ranking-note">Kết quả bình chọn trực tuyến đã chốt</p>
      <div className="premium-podium" data-count={top3.length}>
        {top3.map(({ destination, rank, tied }, index) => <TopRankCard
          key={destination.id}
          rank={rank}
          destination={destination}
          delay={index * 180}
          play={play}
          order={classicPodium ? [2, 1, 3][index] : index + 1}
          tied={tied}
        />)}
      </div>
      <div className="flex justify-center mt-8 sm:mt-10">
        <button className="text-link cursor-pointer text-sm sm:text-base font-bold inline-flex items-center gap-1.5" onClick={() => setLeaderboardModalOpen(true)}>
          <span>Xem toàn bộ bảng xếp hạng</span><ArrowUpRight size={18} />
        </button>
      </div>
    </div>
  </section>;
}
