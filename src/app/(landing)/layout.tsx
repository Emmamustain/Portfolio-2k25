import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Image from "next/image";

export default function LandingPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative w-full lg:h-screen p-0 sm:p-5">
      <div className="w-full h-full rounded-2xl sm:border flex flex-wrap justify-between lg:divide-x">
        <div className="w-full lg:w-[46%] p-0 lg:h-full">
          <Image
            src="/PhotoCouv.png"
            alt="Amina BENELHADJ SAID"
            width={2202}
            height={721}
            className="block w-full h-auto rounded-2xl "
          />
          <div className="p-2 md:p-8">
            <Hero />
          </div>
        </div>
        <div
          id="tab-section"
          className="relative w-full mt-3 max-w-4xl mx-auto lg:mt-0 lg:h-full lg:w-[54%] p-2 md:p-8 lg:overflow-y-scroll"
        >
          <Navbar />
          {children}
        </div>
      </div>
    </main>
  );
}
