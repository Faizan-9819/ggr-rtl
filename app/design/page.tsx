import { permanentRedirect } from "next/navigation";
import { DESIGNS_BASE } from "../designs/design-routes";

/** /design has no page of its own — send it to the listing. */
export default function DesignRedirect() {
  permanentRedirect(DESIGNS_BASE.en);
}
