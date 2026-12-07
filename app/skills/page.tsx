import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Technical Index",
  description:
    "A visual index of Ashmeet Singh's engineering tools and technologies.",
};
const descriptions: Record<string, string> = {
  "Programming Languages": "The materials I use to shape a system.",
  "AI / Machine Learning":
    "Models, agents, and the connective tissue between them.",
  "Backend Development": "Protocols and services built for useful complexity.",
  Databases: "Where state becomes a product decision.",
  "Tools and Technologies": "The working surface around the code.",
};

export default function SkillsPage() {
  return (
    <div className="editorial-page skills-page">
      <header className="page-intro skills-intro">
        <p className="kicker">INDEX / 02</p>
        <h1>
          Tools of
          <br />
          <em>the trade.</em>
        </h1>
        <p className="intro-copy">
          Not a scorecard. A living catalogue of the languages, frameworks, and
          systems I reach for when the problem is worth solving properly.
        </p>
      </header>
      <div className="skill-index">
        {Object.entries(skills).map(([category, items], index) => (
          <section className="skill-row" key={category}>
            <div className="skill-heading">
              <span>0{index + 1}</span>
              <h2>{category}</h2>
              <p>{descriptions[category]}</p>
            </div>
            <div className="skill-list">
              {items.map((item) => (
                <Link href="/projects" key={item}>
                  {item}
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
