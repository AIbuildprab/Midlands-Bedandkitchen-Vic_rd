import type { Metadata } from "next";
import { HoldPage } from "@/components/HoldPage";

export const metadata: Metadata = {
  title: "Temporarily on hold — Midlands Bedrooms and Kitchens",
  description:
    "This website is temporarily on hold. Contact Aurarush on WhatsApp.",
  robots: { index: false, follow: false },
};

export default function Home() {
  return <HoldPage />;
}
