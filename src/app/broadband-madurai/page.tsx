import CityLandingPage, {
  buildLocationMetadata,
} from "@/components/Location/CityLandingPage";
import { getLocationBySlug } from "@/data/locations";

const location = getLocationBySlug("broadband-madurai")!;

export const metadata = buildLocationMetadata(location);

export default function BroadbandMaduraiPage() {
  return <CityLandingPage location={location} />;
}
