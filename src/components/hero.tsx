"use client";

import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Trophy } from "lucide-react";
import { goToSection } from "./header-links";
import { RevealOnScroll } from "./reveal-on-scroll";

export function Hero({ totalVotes }: { totalVotes: number }) {
  return (
    <section id="hero" className="campaign-hero">
      <div className="site-container hero-layout">
        <RevealOnScroll className="hero-copy">
          <h1 className="hero-stagger" style={{ "--i": 0 } as CSSProperties}>
            <span>HỘI THI ĐIỂM ĐẾN DU LỊCH NÔNG THÔN</span>
            <span>VIỆT NAM TỐT NHẤT NĂM 2026</span>
          </h1>
          <p className="hero-description hero-stagger" style={{ "--i": 1 } as CSSProperties}>
            Hội thi được tổ chức nhằm tìm kiếm, giới thiệu và tôn vinh các điểm đến tiêu biểu, mang đậm bản sắc văn hóa, cảnh quan và những trải nghiệm đặc trưng của các vùng quê Việt Nam. Thông qua Hội thi, các giá trị du lịch nông thôn được quảng bá rộng rãi, góp phần bảo tồn bản sắc văn hóa, phát huy tiềm năng địa phương và thúc đẩy phát triển du lịch bền vững.
          </p>

          <div className="hero-actions hero-stagger" style={{ "--i": 2 } as CSSProperties}>
            <button
              type="button"
              onClick={() => goToSection("leaderboard")}
              className="vote-button cursor-pointer"
            >
              Xem kết quả <ArrowUpRight size={19} />
            </button>
            <button
              type="button"
              onClick={() => goToSection("how-to-vote")}
              className="hero-text-link cursor-pointer"
            >
              Thể lệ bình chọn <ArrowDown size={16} />
            </button>
          </div>
        </RevealOnScroll>

        <RevealOnScroll className="hero-countdown">
          <p style={{ "--i": 3 } as CSSProperties} className="hero-stagger mb-2 flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-wider text-white sm:text-base">
            <Trophy aria-hidden="true" className="size-5 shrink-0 text-[#FF9F00]" />
            Bình chọn đã kết thúc
          </p>
          <p style={{ "--i": 4 } as CSSProperties} className="hero-stagger flex flex-wrap items-baseline gap-x-2">
            <strong className="text-[clamp(1.5rem,5vw,3rem)] leading-none font-black text-white tabular-nums">
              {totalVotes.toLocaleString("vi-VN")}
            </strong>
            <span className="text-sm font-semibold text-[#A7F3D0]">lượt bình chọn trực tuyến</span>
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
