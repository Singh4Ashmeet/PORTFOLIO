import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { achievements, leadership, profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Ashmeet",
  description: "The engineering story of Ashmeet Singh.",
};
export default function AboutPage() {
  return (
    <div className="editorial-page about-page">
      <header className="page-intro about-intro">
        <p className="kicker">ABOUT / 03</p>
        <h1>
          Make the
          <br />
          <em>complex legible.</em>
        </h1>
        <p className="intro-copy">
          I am a Computer Science undergraduate at GTBIT Delhi, building AI
          products and backend systems that are rigorous underneath and clear on
          the surface.
        </p>
      </header>
      <section className="statement">
        <span className="section-mark">01 / PHILOSOPHY</span>
        <p>
          Good engineering is not only about making a system work. It is about
          making the next decision easier — for the user, the team, and the
          person who has to debug it at 2am.
        </p>
      </section>
      <section className="principles">
        <span className="section-mark">02 / PRINCIPLES</span>
        <div className="principle-list">
          <article>
            <b>A</b>
            <h2>Clarity is a feature.</h2>
            <p>
              Interfaces, APIs, and architecture should tell the truth about the
              problem they solve.
            </p>
          </article>
          <article>
            <b>B</b>
            <h2>Systems have a voice.</h2>
            <p>
              The best technical choices create a recognizable product
              experience, not just a successful build.
            </p>
          </article>
          <article>
            <b>C</b>
            <h2>Reliability is empathy.</h2>
            <p>
              Security, observability, and thoughtful failure modes are how
              software respects its users.
            </p>
          </article>
        </div>
      </section>
      <section className="journey">
        <span className="section-mark">03 / THE JOURNEY</span>
        <div className="timeline">
          <div>
            <strong>2025 - 29</strong>
            <p>
              {profile.education.degree}
              <br />
              {profile.education.school}
            </p>
          </div>
          {leadership.slice(0, 3).map((item, i) => (
            <div key={`${item.title}-${i}`}>
              <strong>0{i + 1}</strong>
              <p>
                {item.title}
                <br />
                <small>{item.organization}</small>
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="identity">
        <span className="section-mark">04 / OUTSIDE THE REPO</span>
        <div>
          <h2>
            Delhi based.
            <br />
            <em>Curious by default.</em>
          </h2>
          <p>
            My working languages are Python, Java, Rust, and TypeScript. My
            spoken ones are {profile.languages.join(", ")}. I like systems
            thinking, honest interfaces, and learning in public.
          </p>
          <p className="achievement-note">
            {achievements.length} verified achievements and a growing body of
            shipped work.
          </p>
          <Link href="/contact">
            Start a conversation <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
