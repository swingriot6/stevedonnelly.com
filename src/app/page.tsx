import { Hero } from "@/components/home/Hero";
import { Video } from "@/components/home/Video";
import { About } from "@/components/home/About";
import { Work } from "@/components/home/Work";
import { Built } from "@/components/home/Built";
import { Photography } from "@/components/home/Photography";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Built />
      <Video />
      <About />
      <Photography />
      <Contact />
    </>
  );
}
