import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { TestimonialForm } from "@/components/testimonial/TestimonialForm";
import "../arm/arm.css";
import "./testimonial.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--ar-sans" });

export const metadata: Metadata = {
  title: "A few words about Karan",
  description: "Tap a few answers and your testimonial writes itself.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className={`ar tm ${sans.variable}`}>
      <TestimonialForm />
    </main>
  );
}
