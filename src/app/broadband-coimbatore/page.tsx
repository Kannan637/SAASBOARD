import CityLandingPage, {
  buildLocationMetadata,
} from "@/components/Location/CityLandingPage";
import { getLocationBySlug } from "@/data/locations";

const location = getLocationBySlug("broadband-coimbatore")!;

export const metadata = buildLocationMetadata(location);

export default function BroadbandCoimbatorePage() {
  return <CityLandingPage location={location} />;
}
