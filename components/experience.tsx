import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  duration: string;
  descriptions: string[];
};

const experiences: ExperienceEntry[] = [
  {
    id: "altudo",
    company: "Altudo Consultancy Services",
    role: "Junior Software Engineer",
    duration: "Sep 2025 - Present",
    descriptions: [
      "Designed and implemented multiple frontend components using Next.js 15, React 19, Tailwind CSS, and Typescript as a shadow resource, following atomic design principles for frontend system design.",
      "Built and integrated Large Language Model (LLM) support in the frontend of the project and Delivered 6+ user stories in a week for a production application, covering the full design and development of frontend components using HTML, .NET, and Tailwind CSS, with logic written in vanilla JavaScript.",
      "Implemented LLM support in the frontend, enabling AI-based queries and features across multiple pages while maintaining code quality and performance using ESLint, Prettier, Lighthouse, and axe."
    ],
  },
  {
    id: "intentjs",
    company: "IntentJS (Open Source)",
    role: "Frontend Engineer, Contract",
    duration: "Apr 2025 - May 2025",
    descriptions: [
      "Solely designed and built the complete marketing site for IntentJS, an open-source web framework with 870 GitHub stars, shipping 17+ reusable, accessible, responsive components in Next.js and TypeScript.",
      "Iterated directly with the founder through 3 design-review cycles using Figma and Framer, launching the site within 2 months of kickoff.",
      "Continue contributing as a project maintainer, maintaining the frontend beyond the engagement.",
    ],
  },
  {
    id: "hanalabs",
    company: "HanaLabs",
    role: "Frontend Engineer Intern",
    duration: "Dec 2024 - Mar 2025",
    descriptions: [
      "Built 20+ reusable, responsive UI components for an event management and RSVP platform serving a US-based client, covering event discovery, registration, and user interactions across mobile, tablet, and desktop.",
      "Integrated 7+ backend APIs into the frontend, enabling 5+ event workflows end to end and cutting data-fetching issues reported in QA during development.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="px-6 text-foreground sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-3xl mt-10">
        <h2
          id="experience-heading"
          className="text-xl font-semibold tracking-tight"
        >
          Experience
        </h2>
        <Accordion
          className="border-none bg-none"
        >
          {experiences.map((experience) => (
            <AccordionItem
              key={experience.id}
              value={experience.id}
              className="border-none data-open:bg-transparent"
            >
              <AccordionTrigger className="group items-center p-0 py-2 text-left hover:no-underline cursor-pointer">
                <span className="flex flex-1 items-center justify-between">
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-medium text-foreground group-hover:underline">
                      {experience.company}
                    </span>
                    <span className="text-sm font-normal text-muted-foreground">
                      {experience.role}
                    </span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-sm font-normal text-muted-foreground">
                    {experience.duration}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5">
                <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-foreground">
                  {experience.descriptions.map((description) => (
                    <li key={description}>{description}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
