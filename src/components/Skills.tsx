import { skills } from "@/data/skills";
import { IconZap } from "@/components/icons";

export default function Skills() {
  return (
    <section id="skills" className="section scroll-mt-24 reveal" data-reveal data-reveal-delay="500">
      <p className="section-label"><IconZap />My Skills</p>

      <ul className="skill-grid">
        {skills.map((skill) => (
          <li key={skill.name} className="skill-badge">
            {"logo" in skill ? (
              <span className="skill-icon">
                {/* eslint-disable-next-line @next/next/no-img-element -- static local SVG, nothing to optimise */}
                <img
                  src={skill.logo}
                  alt=""
                  className={`skill-logo${skill.wide ? " skill-logo-wide" : ""}${skill.mono ? " skill-logo-mono" : ""}`}
                />
              </span>
            ) : (
              <span className="skill-icon" style={{ color: skill.color }}>
                <skill.icon size={14} />
              </span>
            )}
            {/* A wordmark already spells the name, so keep the text for screen readers only */}
            <span className={"logo" in skill && skill.wide ? "sr-only" : undefined}>{skill.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
