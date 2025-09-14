import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Image from "next/image";

export default function DiplomaPage() {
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
          <div className="mt-10 max-w-2xl">
            <div className="mx-auto max-w-4xl px-4">
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                Conference Certificate (ICTO 2024 – Paris)
              </h2>
              <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-300">
                I co-authored and presented a paper on scaling the War9a
                application at the International Conference on Technologies in
                Organization (ICTO 2024), held June 25–28, 2024 at the DeVinci
                Samuel Fosso‑Wamba Research Center, Paris, France. The work
                revisited War9a’s architecture to ensure scalability,
                resilience, and low-latency updates across high-traffic use
                cases.
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-start">
                <div className="order-2 md:order-1">
                  <h3 className="text-base font-medium text-neutral-900 dark:text-neutral-100">
                    Paper (high-level)
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-200">
                    <li>
                      • Authors: Amina Benelhad Said, Nora Taleb, Ayout Boustah
                      (Complex Systems Laboratory)
                    </li>
                    <li>
                      • Title (FR): « Révolutionner la gestion des files
                      d’attente: assurer l’évolutivité grâce à une pile moderne
                      »
                    </li>
                    <li>
                      • Focus: modular services, containerized deployment,
                      autoscaling, real-time updates, and observability to
                      support operations at scale.
                    </li>
                    <li>
                      • Note: This public summary omits any credentials or
                      sensitive configuration.
                    </li>
                  </ul>
                </div>

                <figure className="order-1 md:order-2">
                  <img
                    src="./assets/durbar/p1.png"
                    alt="ICTO 2024 Participation Certificate – Amina Benelhad Said"
                    className="w-full rounded-lg shadow-lg ring-1 ring-black/5 dark:ring-white/10"
                  />
                  <figcaption className="mt-2 text-center text-xs text-neutral-500 dark:text-neutral-400">
                    ICTO 2024 – Certificate of Participation (Paris, France)
                  </figcaption>
                </figure>
              </div>

              <div className="mt-6 text-xs text-neutral-500 dark:text-neutral-400">
                Dates: June 25–28, 2024 • Venue: DeVinci Samuel Fosso‑Wamba
                Research Center, Paris, France
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
