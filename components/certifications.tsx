type CertificationItem = {
  title: string;
  description: string;
};

const certificationItems: CertificationItem[] = [
  {
    title: "Appwrite Hacktoberfest Hackathon 2024",
    description: "Finalist among 700+ participants.",
  },
  {
    title: "Anthropic",
    description: "Claude 101; AI Fluency: Framework and Foundations.",
  },
  {
    title: "Linux Foundation",
    description: "LFC111: Open Source Technical Documentation Essentials.",
  },
  {
    title: "Microsoft Learn",
    description:
      "Earned 20+ badges and 8 trophies across cloud computing, open source, and technical learning paths.",
  },
  {
    title: "Open Source Workshop",
    description:
      "Mentored 20+ students on open-source contribution workflows, helping each make their first pull request on GitHub.",
  },
];

export default function Certifications() {
  return (
    <section
      aria-labelledby="certifications-heading"
      className="pb-16"
    >
      <div className="mx-auto w-full max-w-3xl">
        <h2
          id="certifications-heading"
          className="text-xl font-semibold tracking-tight"
        >
          Certifications &amp; Miscellaneous
        </h2>
        <div className="mt-3 space-y-5">
          {certificationItems.map((item) => (
            <article key={item.title}>
              <h3 className="text-base font-medium tracking-tight">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
