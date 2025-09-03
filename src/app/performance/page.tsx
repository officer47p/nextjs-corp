import Hero from "@/components/hero";
import performanceImage from "../../../public/performance.jpg";

export default function PerformancePage() {
  return (
    <Hero
      imageData={performanceImage}
      imageAlt="performance"
      title="Performance"
    />
  );
}
