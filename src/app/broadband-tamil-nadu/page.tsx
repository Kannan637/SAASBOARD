import CityLandingPage, {
  buildLocationMetadata,
} from "@/components/Location/CityLandingPage";
import { getLocationBySlug } from "@/data/locations";

const location = getLocationBySlug("broadband-tamil-nadu")!;

export const metadata = buildLocationMetadata(location);

export default function BroadbandTamilNaduPage() {
  return <CityLandingPage location={location} />;
}
