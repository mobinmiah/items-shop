import About from "@/components/(HomeSections)/About/page";
import CallToAction from "@/components/(HomeSections)/CallToAction/page";
import Features from "@/components/(HomeSections)/Features/page";
import Hero from "@/components/(HomeSections)/Hero/page";
import HomeStats from "@/components/(HomeSections)/HomeStats/page";
import HowItWorks from "@/components/(HomeSections)/HowItWorks/page";
import Testimonials from "@/components/(HomeSections)/Testimonials/page";

export default function Home() {
  return (
    <div className="flex flex-col gap-24">
      <Hero />
      <Features />
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <About />
      </div>
      <HowItWorks />
      <HomeStats />
      <Testimonials />
      <section className="bg-primary text-primary-content rounded-box p-10 text-center space-y-4">
        <CallToAction />
      </section>
    </div>
  );
}
