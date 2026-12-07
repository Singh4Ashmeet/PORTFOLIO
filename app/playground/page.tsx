import type { Metadata } from "next";
import { DeveloperPlayground } from "@/components/playground/DeveloperPlayground";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Interactive API simulator, system architecture explorer, and WebSocket event stream demonstrations for Ashmeet Singh's projects.",
};

export default function PlaygroundPage() {
  return <DeveloperPlayground />;
}
