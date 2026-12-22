import { permanentRedirect } from "next/navigation";

export default function LegacyGraduationPage() {
  permanentRedirect("/graduations");
}
