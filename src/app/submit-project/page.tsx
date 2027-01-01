import { permanentRedirect } from "next/navigation";
import { route } from "@/routes.generated";

export default function LegacySubmitProjectRedirect() {
  permanentRedirect(route("projects.submit"));
}
