import CityLandingPage, {
  buildLocationMetadata,
} from "@/components/Location/CityLandingPage";
import { getLocationBySlug } from "@/data/locations";

const location = getLocationBySlug("broadband-trichy")!;

export const metadata = buildLocationMetadata(location);

export default function BroadbandTrichyPage() {
  return <CityLandingPage location={location} />;
}
