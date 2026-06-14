import Hero from "@/components/sections/Hero";
import ProblemSolution from "@/components/sections/ProblemSolution";
import Calculator from "@/components/sections/Calculator";
import FeaturedWork from "@/components/sections/FeaturedWork";
import ContactCTA from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <Calculator />
      <FeaturedWork />
      <ContactCTA />
    </main>
  );
}
