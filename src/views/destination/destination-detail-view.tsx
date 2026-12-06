import type { PageProps } from "@/types/destination-route";
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { findContestDestination } from "@/lib/contest-results";
import { DestinationDetailClient } from "@/components/destination-detail-client";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Playfair_Display } from "next/font/google";
import { destinationUrl, publicImageUrl } from "@/lib/site";

const editorial = Playfair_Display({ subsets: ["latin", "vietnamese"], display: "swap", variable: "--font-profile-serif" });

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id: slug } = await params;
  const destination = findContestDestination(slug);
  if (destination) {
    const canonical = destinationUrl(destination.slug);
    const image = publicImageUrl(destination.thumbnailUrl);
    const images = image ? [{ url: image, alt: destination.title }] : [];
    return {
      title: destination.title,
      description: destination.brief,
      alternates: { canonical },
      openGraph: {
        type: "article",
        locale: "vi_VN",
        siteName: "Hội thi Du lịch Nông thôn 2026",
        title: destination.title,
        description: destination.brief,
        url: canonical,
        images,
      },
      twitter: {
        card: image ? "summary_large_image" : "summary",
        title: destination.title,
        description: destination.brief,
        images: image ? [image] : [],
      },
    };
  }
  return {
    title: "Chi tiết điểm đến",
    robots: { index: false, follow: false },
  };
}

async function DestinationContent({ params }: PageProps) {
  const { id: slug } = await params;
  const destination = findContestDestination(slug);
  if (!destination) notFound();

  return (
    <div className={`destination-detail-page ${editorial.variable}`}>
      <Navbar />

      <main className="profile-page-main">
        <DestinationDetailClient destination={destination} />
      </main>

      <Footer />
    </div>
  );
}

export default function DestinationDetailView(props: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-8 text-[#026E4E] font-bold">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#026E4E] border-t-transparent" />
            <span>Đang tải thông tin điểm đến…</span>
          </div>
        </div>
      }
    >
      <DestinationContent {...props} />
    </Suspense>
  );
}
