import type { Metadata } from "next";
import { GiftSender } from "@/components/GiftSender";

export const metadata: Metadata = {
  title: "Send a surprise",
  robots: { index: false, follow: false },
};

export default function SendPage() {
  return <GiftSender />;
}
