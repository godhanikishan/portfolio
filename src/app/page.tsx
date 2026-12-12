import { Experience } from "@/components/sections/experience";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Playground } from "@/components/sections/playground";
import { Statement } from "@/components/sections/statement";
import { Work } from "@/components/sections/work";
import { ScrollScenes } from "@/components/scroll-scenes";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <ScrollScenes />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Statement />
        <Work />
        <Playground />
        <Experience />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
