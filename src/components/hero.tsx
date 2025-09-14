import { siteConfig } from "@/config/site.config";
import { portfolioConfig } from "@/config/portfolio.config";
import { Socials } from "@/components/socials";
import Link from "next/link";
import ThemeToggler from "@/components/theme/theme-toggler";
import { Rss } from "lucide-react";
import { Button } from "@/components/ui/button";
import { skillsConfig } from "@/config/skills.config";

export default function Hero() {
  return (
    <section className="w-full flex flex-col lg:min-h-[calc(100vh-7rem)]">
      <div className="flex justify-between items-center mt-6">
        <h1 className="head-text-sm">{portfolioConfig.name}</h1>
        <div className="flex items-center gap-2">
          <ThemeToggler />
        </div>
      </div>
      <h3 className="mt-2 text-lg">
        {portfolioConfig.tagline} <span className="sr-only">tagline</span>
      </h3>
      <p className="my-6 max-w-2xl text-foreground/80">
        Hi, I’m Amina 👋 — crafting web experiences
      </p>
      <Socials />
      <div className="hidden md:flex flex-col text-sm space-y-2 rounded max-w-2xl text-foreground/70 my-7">
        {skillsConfig.map((skill) => (
          <p key={skill.category}>
            <span className="font-semibold text-primary/80">
              {skill.category}:
            </span>{" "}
            {skill.technologies.join(", ")}
          </p>
        ))}
        <div className="text-foreground pt-6 text-[16px]">
          I&apos;m a passionate web developer focused on building scalable,
          interactive experiences with clean architecture and refined UX. With
          some freelance experience, I design responsive, accessible interfaces
          using React, Next.js, and Tailwind, and deliver reliable backends in
          Node.js and PHP. Curious by nature, I learn fast, collaborate closely
          from concept to deployment, and ship performant, maintainable software
          that feels effortless to use.
        </div>
      </div>
    </section>
  );
}
