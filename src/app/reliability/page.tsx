import Hero from "@/components/hero";
import reliabilityImage from "../../../public/reliability.jpg";

export default function ReliabilityPage() {
  return (
    <Hero
      imageData={reliabilityImage}
      imageAlt="reliability"
      title="Reliability"
    />
  );
}
