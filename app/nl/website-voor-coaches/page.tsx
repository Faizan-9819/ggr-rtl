import IndustryRoute, { industryMetadata } from "@/app/industry/IndustryRoute";
import { COACHES } from "@/app/website-for-coaches/data";

/* The same page as /website-for-coaches, with its Dutch copy. */
export const metadata = industryMetadata(COACHES, "nl");

export default function Page() {
  return <IndustryRoute page={COACHES} locale="nl" />;
}
