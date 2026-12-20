"use client";

import { useId, useState, type CSSProperties } from "react";
import { ChevronRight, CircleCheck, Terminal } from "lucide-react";
import { experiences } from "@/data/experiences";
import { IconBriefcase } from "@/components/icons";
import type { Experience as ExperienceEntry } from "@/types";

const VISIBLE_COUNT = 2;

function TraceItem({ exp, step }: { exp: ExperienceEntry; step: number }) {
  const [open, setOpen] = useState(true);
  const contentId = useId();
  const Icon = exp.confidential ? Terminal : CircleCheck;

  return (
    <article
      className={`trace-item${exp.confidential ? " trace-item-alert" : ""}`}
      style={{ "--trace-step": step } as CSSProperties}
    >
      <button
        type="button"
        className="trace-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={contentId}
      >
        <span className="trace-line">
          <Icon className="trace-icon" aria-hidden />
          <span className="trace-title">{exp.company}</span>
          <ChevronRight className="trace-icon trace-chevron" aria-hidden />
        </span>
        <span className="exp-period">{exp.period}</span>
      </button>

      <div id={contentId} className={`trace-content${open ? " open" : ""}`}>
        <div className="trace-content-clip">
          <div className="trace-content-inner">
            {exp.confidential ? (
              <>
                <span className="exp-tag">Classified</span>
                <div className="exp-terminal">
                  <p>$ cat experience.md</p>
                  <p className="exp-terminal-error">Error: access denied (classified)</p>
                </div>
              </>
            ) : (
              <>
                <p className="exp-role">
                  {exp.role} – {exp.stack}
                </p>

                <p className="exp-title">{exp.title}</p>

                <ul className="exp-list">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Experience() {
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? experiences : experiences.slice(0, VISIBLE_COUNT);
  const hasMore = experiences.length > VISIBLE_COUNT;

  return (
    <section id="work" className="section scroll-mt-24 reveal" data-reveal data-reveal-delay="200">
      <p className="section-label"><IconBriefcase />Professional experience</p>

      <div className="trace">
        {visible.map((exp, index) => (
          <TraceItem
            key={`${exp.company}-${exp.period}`}
            exp={exp}
            // Rows added by "See more" restart the stagger from zero.
            step={index < VISIBLE_COUNT ? index : index - VISIBLE_COUNT}
          />
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          className="see-more"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          {expanded ? "See less" : "See more"}
          <span className={`chevron${expanded ? " up" : ""}`} aria-hidden>
            ▾
          </span>
        </button>
      )}
    </section>
  );
}
