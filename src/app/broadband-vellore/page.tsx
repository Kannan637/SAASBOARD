import CityLandingPage, {
  buildLocationMetadata,
} from "@/components/Location/CityLandingPage";
import { getLocationBySlug } from "@/data/locations";

const location = getLocationBySlug("broadband-vellore")!;

export const metadata = buildLocationMetadata(location);

export default function BroadbandVellorePage() {
  return <CityLandingPage location={location} />;
}
