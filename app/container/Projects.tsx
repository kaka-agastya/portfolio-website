import Image from "next/image";
import Section from "../../components/Section";
import Collapsible from "@/components/Collapsible";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import Floaty from "@/components/characters/Floaty";
import { CursorBuddy, StarBuddy } from "@/components/characters/Stickers";
import { GithubIcon } from "@/components/Nav";
import { profile, projects } from "@/data/cv";
import { ArrowUpRight } from "lucide-react";

const ACCENTS = ["bg-sun", "bg-cobalt text-paper"];

export default function Projects() {
  return (
    <Section
      id="projects"
      index="02"
      label="Projects"
      color="cobalt"
      title="Selected work, built end to end."
      intro="Learning platforms, automation, dashboards and company sites. Open a card for the details."
      deco={
        <Floaty className="w-24 lg:w-28" rotate={-10}>
          <StarBuddy />
        </Floaty>
      }
    >
      <div className="flex flex-col gap-6 lg:gap-8">
        {projects.map((p, i) => {
          const [lead, ...rest] = p.points;
          const accent = ACCENTS[i % ACCENTS.length];
          return (
            <Reveal key={i}>
              {/* Wide screens: two columns. With an image: image | everything else. Without: title | description. */}
              <article
                className={`lift group overflow-hidden rounded-2xl border-2 border-line bg-paper shadow-brutal ${p.image ? "lg:grid lg:grid-cols-[2fr_3fr]" : ""}`}
              >
                {p.image && (
                  <div className={`border-b-2 border-line p-5 sm:p-7 lg:border-r-2 lg:border-b-0 ${accent}`}>
                    <div className="relative aspect-[16/9] overflow-hidden rounded-xl border-2 border-line bg-bg-soft">
                      <Image
                        src={p.image}
                        alt={`${p.name} preview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        loading={i === 0 ? "eager" : "lazy"}
                        className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>
                )}

                <div className={p.image ? "" : "lg:grid lg:grid-cols-[2fr_3fr]"}>
                  <div className={`border-b-2 border-line p-5 sm:p-7 ${p.image ? "" : "lg:border-r-2 lg:border-b-0"} ${accent}`}>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-2xl font-semibold tracking-tight lg:text-3xl">{p.name}</h3>
                      <p className="shrink-0 rounded-lg border-2 border-line bg-paper px-2 py-1 font-mono text-[11px] text-line">{p.period}</p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed">{p.role}</p>
                    <div className="mt-6 flex">
                      {p.link ? (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border-2 border-line bg-paper px-3.5 py-1.5 text-sm font-medium text-line transition-colors hover:bg-line hover:text-paper"
                        >
                          View project <ArrowUpRight size={16} />
                          <span className="sr-only">{p.name} (opens in a new tab)</span>
                        </a>
                      ) : (
                        <span className="rounded-full border-2 border-dashed border-current px-3.5 py-1.5 text-sm">
                          Private project
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-5 p-5 sm:p-7">
                    <p className="text-sm leading-relaxed text-fg-muted">{lead}</p>

                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-lg border-2 border-line bg-bg-soft px-2.5 py-1 font-mono text-[11px]">
                          {t}
                        </span>
                      ))}
                    </div>

                    {rest.length > 0 && (
                      <Collapsible
                        buttonClassName="border-t-2 border-dashed border-line/30 pt-4 text-sm font-medium"
                        summary={<span>More details</span>}
                      >
                        <ul className="space-y-3 pt-3 pb-1">
                          {rest.map((pt, j) => (
                            <li key={j} className="relative pl-6 text-sm leading-relaxed text-fg-muted">
                              <span className="absolute top-[0.2em] left-0 text-cobalt" aria-hidden="true">✦</span>
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </Collapsible>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}

        <Reveal>
          <div className="relative flex min-h-80 flex-col justify-between gap-24 overflow-hidden rounded-2xl border-2 border-line bg-cobalt text-paper p-6 shadow-brutal sm:p-8 lg:min-h-112 lg:p-12">
            <p className="font-mono text-xs font-medium uppercase tracking-wider">More work</p>
            <div className="relative z-10 flex flex-col gap-6">
              <p className="max-w-3xl font-display text-3xl font-semibold sm:text-4xl lg:text-6xl leading-tight tracking-tight">
                Experiments and side projects live on GitHub.
              </p>
              <Button href={profile.github} variant="outline" external className="self-start">
                <GithubIcon size={16} /> {profile.github.replace(/^https?:\/\//, "")}
              </Button>
            </div>
            <Floaty className="absolute top-6 right-6 w-24 sm:w-28 lg:top-12 lg:right-16 lg:w-48" rotate={-14} amp={8}>
              <CursorBuddy />
            </Floaty>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
