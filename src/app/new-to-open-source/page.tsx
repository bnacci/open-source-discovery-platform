import { permanentRedirect } from "next/navigation";
import { route } from "@/routes.generated";

export default function LegacyFirstPRRedirect() {
  permanentRedirect(route("first-pr"));
}
