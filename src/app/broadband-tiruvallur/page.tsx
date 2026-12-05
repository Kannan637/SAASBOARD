import CityLandingPage, {
  buildLocationMetadata,
} from "@/components/Location/CityLandingPage";
import { getLocationBySlug } from "@/data/locations";

const location = getLocationBySlug("broadband-tiruvallur")!;

export const metadata = buildLocationMetadata(location);

export default function BroadbandTiruvallurPage() {
  return <CityLandingPage location={location} />;
}
