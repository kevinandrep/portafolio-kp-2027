import type { Metadata } from "next";
import { CvScene } from "@/scenes/cv/cv.scene";
export const metadata: Metadata = { title: "Currículum", alternates: { canonical: "/cv" } };
export default function CvPage() { return <CvScene />; }
