const links = [
  {
    label: "GitHub",
    href: "https://github.com/AdityaSrivastava185",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aditya-srivastava-92396a235/",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:adityasrivastava9850152@gmail.com",
    external: false,
  },
];

export function Hero() {
  return (
      <section aria-labelledby="hero-heading" className="mx-auto w-full max-w-3xl">
        <h1
          id="hero-heading"
          className="text-5xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl lg:text-xl"
        >
          Aditya Srivastava
        </h1>
        <p className="text-md font-medium text-muted-foreground sm:text-md">
          Software Engineer
        </p>
        <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-md">
          Software engineer with 1+ years of experience specialising in frontend,
          with a full-stack foundation in Next.js, React, TypeScript, and Node.js.
        </p>
        {/* <nav
          aria-label="Portfolio links"
          className="mt-8 flex flex-wrap gap-x-6 gap-y-3"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
            >
              {link.label}
              {link.external ? (
                <span aria-hidden="true" className="text-muted-foreground">
                  ↗
                </span>
              ) : null}
            </a>
          ))}
        </nav> */}
      </section>
  );
}
