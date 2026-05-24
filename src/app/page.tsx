import { redirect } from "next/navigation";
import { DEFAULT_PRIVATE_SLUG, loveRoute } from "@/lib/routes";

export default function HomePage() {
  redirect(loveRoute(DEFAULT_PRIVATE_SLUG));
}
