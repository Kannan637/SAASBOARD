import CityLandingPage, {
  buildLocationMetadata,
} from "@/components/Location/CityLandingPage";
import { getLocationBySlug } from "@/data/locations";

const location = getLocationBySlug("broadband-chennai")!;

export const metadata = buildLocationMetadata(location);

export default function BroadbandChennaiPage() {
  return <CityLandingPage location={location} />;
}
