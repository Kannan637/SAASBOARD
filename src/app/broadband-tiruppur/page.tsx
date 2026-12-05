import CityLandingPage, {
  buildLocationMetadata,
} from "@/components/Location/CityLandingPage";
import { getLocationBySlug } from "@/data/locations";

const location = getLocationBySlug("broadband-tiruppur")!;

export const metadata = buildLocationMetadata(location);

export default function BroadbandTiruppurPage() {
  return <CityLandingPage location={location} />;
}
