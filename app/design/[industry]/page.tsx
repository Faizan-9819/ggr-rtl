import { permanentRedirect } from "next/navigation";
import {
  categoryFromIndustrySlug,
  designsHref,
} from "../../designs/design-routes";

/** /design/<industry> has no page of its own — send it to the listing. */
export default async function DesignIndustryRedirect({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry } = await params;
  permanentRedirect(
    designsHref("en", categoryFromIndustrySlug(industry, "en")),
  );
}
