import { experiencesConfig } from "@/config/experience.config";
import type { Experience as ExperienceType } from "@/types";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";

export async function generateMetadata(): Promise<Metadata> {
  const description = `Hey, I'm ${
    siteConfig.creator.name
  }. I've worked with a variety of companies and have experience in different roles. I've also made a few projects on my own. Here's a list of my work experience.
    ${experiencesConfig
      .map((exp) => {
        return `${exp.title} at ${exp.title}.`;
      })
      .join("\n")}
    `;
  const keywords = [
    ...siteConfig.keywords,
    "Experience",
    ...experiencesConfig.map((exp) => exp.title),
  ];
  const title = `Experience | ${siteConfig.creator.name} | ${siteConfig.name}`;
  const og = `${siteConfig.siteUrl}/experience-og.png`;

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      url: `${siteConfig.siteUrl}/experience`,
      siteName: siteConfig.name,
      images: [
        {
          url: og,
          width: 1800,
          height: 1000,
          alt: title,
        },
      ],
      type: "website",
      locale: "en_US",
    },
  };
}

export default function ExperienceSection() {
  return (
    <div className="w-full max-w-xl space-y-10 mt-10">
      {experiencesConfig.map((exp, i) => {
        return <Experience key={i} experience={exp} />;
      })}
    </div>
  );
}

const Experience = ({ experience }: { experience: ExperienceType }) => {
  return (
    <div>
      <div className="flex justify-between flex-wrap">
        <div className="font-semibold flex flex-wrap  items-center gap-1 md:gap-2"></div>
        <p className="text-muted-foreground text-xs">
          {experience.start} - {experience.end}
        </p>
      </div>
      <p className="tracking-tight">{experience.title}</p>
      <ul className="list-disc pl-5 text-sm text-muted-foreground">
        {experience.description.map((exp, i) => {
          return <li key={i}>{exp}</li>;
        })}
      </ul>
    </div>
  );
};
