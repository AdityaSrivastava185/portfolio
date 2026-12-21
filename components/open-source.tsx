import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Contribution = {
  name: string;
  description: string;
  href: string;
};

const contributions: Contribution[] = [
  {
    name: "Microsoft Web-Dev-For-Beginners",
    description:
      "Improved the beginner Git contribution guide by documenting git push -u upstream setup and the modern git switch alternative to git checkout through merged PR #1360.",
    href: "https://github.com/microsoft/Web-Dev-For-Beginners/pull/1360",
  },
  {
    name: "Prisma ORM",
    description:
      "Clarified beginner documentation for prisma migrate dev versus prisma db push, covering use cases, benefits, and cautions for database migrations through merged PR #6285.",
    href: "https://github.com/prisma/web/pull/6285",
  },
  {
    name: "Vercel AI SDK",
    description:
      "Improved UI alignment, spacing, hover interactions, and visual consistency across the AI SDK website's code examples, OSS stats, and landing sections through open PR #25488.",
    href: "https://github.com/vercel/ai/pull/25488",
  },
  {
    name: "OpenCode (Anomaly)",
    description:
      "Fixed a documentation scroll-spy bug where short sections highlighted the wrong heading by aligning active-section detection with scroll-margin-top behavior through open PR #65387.",
    href: "https://github.com/anomalyco/opencode/pull/65387",
  },
];

export default function OpenSource() {
  return (
    <section
      aria-labelledby="open-source-heading"
      className="pb-16"
    >
      <div className="mx-auto w-full max-w-3xl">
        <h2
          id="open-source-heading"
          className="text-xl font-semibold tracking-tight"
        >
          Open Source Contributions
        </h2>
        <Accordion className="mt-3 border-none bg-none">
          {contributions.map((contribution) => (
            <AccordionItem
              key={contribution.name}
              value={contribution.name}
              className="border-none data-open:bg-transparent"
            >
              <AccordionTrigger className="group w-full items-center p-0 py-2 text-left hover:no-underline cursor-pointer">
                <span className="font-medium text-foreground group-hover:underline">
                  {contribution.name}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 px-0">
                <p className="max-w-2xl text-sm leading-6 text-foreground">
                  {contribution.description}
                </p>
                <Link
                  href={contribution.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex flex-row items-center justify-center gap-1 rounded-xl text-muted-foreground hover:text-foreground"
                >
                  View PR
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
