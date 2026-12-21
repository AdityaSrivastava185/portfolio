import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionPrimitive,
  AccordionTrigger,
} from "@/components/ui/accordion";

type ProjectEntry = {
  name: string;
  description: string;
  href: string;
};

const projects: ProjectEntry[] = [
  {
    name: "Telementry Orbit Copilot",
    description:
      "An interactive NASA telemetry dashboard for the SMAP satellite and Curiosity rover that visualizes anomalies across 81 telemetry channels. A TypeScript pipeline prepares chart-ready data with min/max downsampling, while a Next.js and shadcn interface lets users inspect anomalies and open plain-English LLM explanations powered by the Vercel AI SDK and Groq. Responses are validated with Zod and cached per anomaly.",
    href: "https://github.com/AdityaSrivastava185/Telementary-Orbit-Copilot",
  },
  {
    name: "ResumeLens",
    description:
      "An AI-powered resume analyser built with TypeScript, Puter.js, and React Router. It parses uploaded PDFs and generates an overall ATS compatibility score plus five scored categorie-ATS, tone and style, content, structure, and skills-with tailored improvement tips based on the target job title and description. A structured prompt and typed JSON schema power the score dashboard and personalized feedback.",
    href: "https://github.com/AdityaSrivastava185/AI-Resume-Analyser",
  },
];

export default function ProjectSection() {
  return (
    <section aria-labelledby="projects-heading" className="mt-10 pb-16">
      <div className="mx-auto w-full max-w-3xl">
        <h2
          id="projects-heading"
          className="text-xl font-semibold tracking-tight"
        >
          Projects
        </h2>
        <Accordion className="mt-3 border-none bg-none">
          {projects.map((project) => (
            <AccordionItem
              key={project.name}
              value={project.name}
              className="border-none data-open:bg-transparent"
            >
              <AccordionTrigger className="group w-full items-center p-0 py-2 text-left hover:no-underline cursor-pointer">
                <span className="font-medium text-foreground group-hover:underline">
                  {project.name}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 px-0">
                <p className="max-w-2xl text-sm leading-6 text-foreground">
                    {project.description}
                  </p>
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex flex-row items-center justify-center gap-1 rounded-xl text-muted-foreground hover:text-foreground"
                  >
                    View Live
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-chevrons-right preview-icon"
                    >
                      <path d="m6 17 5-5-5-5" />
                      <path d="m13 17 5-5-5-5" />
                    </svg>
                  </Link>
               
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
