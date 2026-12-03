import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { offscript, works, type Work } from "@/lib/works";
import { cn } from "@/lib/utils";

type MyWorksProps = {
  className?: string;
  // The heading level shifts on pages where "My Works" sits under an h1.
  headingLevel?: "h1" | "h2";
};

export function MyWorks({ className, headingLevel = "h2" }: MyWorksProps) {
  const Heading = headingLevel;

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className={cn("scroll-mt-24", className)}
    >
      <div className="max-w-2xl">
        <Heading
          id="works-heading"
          className="text-4xl font-semibold tracking-tight text-white sm:text-5xl"
        >
          My Works
        </Heading>
        <p className="mt-4 text-base leading-7 text-zinc-300 sm:text-lg">
          Products I co-founded and shipped. They run real gyms and restaurants
          every day.
        </p>
      </div>

      <OffScriptBand />

      <div className="mt-6 space-y-6 sm:space-y-8">
        {works.map((work) => (
          <WorkPanel key={work.slug} work={work} />
        ))}
      </div>
    </section>
  );
}

function OffScriptBand() {
  return (
    <a
      href={offscript.url}
      target="_blank"
      rel="noreferrer"
      className="offscript-band group mt-8 flex flex-col gap-5 rounded-2xl p-5 sm:flex-row sm:items-center sm:gap-8 sm:p-6"
    >
      <Image
        src={offscript.logo}
        alt={offscript.name}
        width={747}
        height={102}
        className="h-6 w-auto shrink-0 self-start sm:h-7 sm:self-center"
      />
      <div className="hidden h-10 w-px shrink-0 bg-white/10 sm:block" />
      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold text-white">
          {offscript.role}, {offscript.name}
          <span className="font-normal text-zinc-400">
            {" "}
            · {offscript.motto}
          </span>
        </p>
        <p className="mt-1 text-sm leading-6 text-zinc-300">
          {offscript.description}
        </p>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-cyan-200 transition-colors duration-200 group-hover:text-white">
        Visit the studio
        <ArrowUpRight
          size={16}
          className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </a>
  );
}

function WorkPanel({ work }: { work: Work }) {
  return (
    <article
      aria-labelledby={`work-${work.slug}`}
      className="work-panel glass-card overflow-hidden"
    >
      {/* A wide banner keeps the 1080px covers at their native sharpness. */}
      <div className="work-cover relative aspect-[16/10] overflow-hidden sm:aspect-[2.4/1]">
        <Image
          src={work.cover}
          alt={work.coverAlt}
          fill
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="work-cover-img object-cover"
        />
        <div aria-hidden="true" className="work-cover-tint" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/35 to-transparent sm:bg-gradient-to-tr sm:via-[#09090b]/25"
        />
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-6 sm:inset-x-8 sm:bottom-8">
          <div>
            <Image
              src={work.logo}
              alt=""
              width={48}
              height={48}
              className="size-11 rounded-xl outline outline-1 -outline-offset-1 outline-white/15"
            />
            <p className="mt-4 max-w-[16ch] text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {work.tagline}
            </p>
          </div>
          <p className="hidden shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-black/50 px-3.5 py-1.5 text-sm font-medium text-cyan-100 tabular-nums backdrop-blur-md md:inline-flex">
            <span aria-hidden="true" className="live-dot" />
            {work.status}
          </p>
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col lg:col-span-5">
          <p className="inline-flex items-center gap-2.5 text-sm font-medium text-cyan-100 tabular-nums md:hidden">
            <span aria-hidden="true" className="live-dot" />
            {work.status}
          </p>
          <h3
            id={`work-${work.slug}`}
            className="mt-5 text-3xl font-semibold tracking-tight text-white md:mt-0"
          >
            {work.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-zinc-400">{work.kind}</p>

          <p className="mt-4 text-[0.9375rem] leading-7 text-zinc-200">
            {work.summary}
          </p>

          <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-1.5">
            {work.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-white/[0.06] px-2 py-1 text-xs font-medium text-zinc-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="pt-7">
            <a
              href={work.url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg bg-cyan-300 py-3 pl-5 pr-4 text-sm font-semibold text-zinc-950 shadow-[0_8px_24px_-8px_rgb(34_211_238/0.6)] transition-[background-color,scale] duration-200 ease-out hover:bg-cyan-200 active:scale-[0.96]"
            >
              Visit {work.domain}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="space-y-3.5">
            {work.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-sm leading-6 text-zinc-300"
              >
                <Check
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-cyan-300"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {work.client ? (
            <div className="mt-7 border-t border-white/10 pt-6">
              <p className="text-sm font-semibold text-white">
                Client build: {work.client.name}, {work.client.place}
                <span className="font-normal text-zinc-400">
                  {" "}
                  · {work.client.platforms}
                </span>
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-300">
                {work.client.description}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
