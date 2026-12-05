import CityLandingPage, {
  buildLocationMetadata,
} from "@/components/Location/CityLandingPage";
import { getLocationBySlug } from "@/data/locations";

const location = getLocationBySlug("broadband-erode")!;

export const metadata = buildLocationMetadata(location);

export default function BroadbandErodePage() {
  return <CityLandingPage location={location} />;
}
