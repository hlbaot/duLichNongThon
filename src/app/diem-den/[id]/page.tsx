import { contestDestinations } from "@/lib/contest-results";
import DestinationDetailView from "@/views/destination/destination-detail-view";

export { generateMetadata } from "@/views/destination/destination-detail-view";

export function generateStaticParams() {
  return contestDestinations.map(({ slug }) => ({ id: slug }));
}

export default DestinationDetailView;
