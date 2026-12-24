import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="wrap flex-1 py-16 md:py-24">
        <h1 className="text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
          This page could not be found.
        </h1>
        <div className="mt-8">
          <Button href="/">Back to the homepage</Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
