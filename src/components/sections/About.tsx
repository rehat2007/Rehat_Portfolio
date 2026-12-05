import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Clock } from "@/components/ui/Clock";

export function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="section-label reveal">
              <span>02</span> About
            </p>
            <h2 className="reveal">
              Engineer by trade,
              <br />
              <em>tinkerer</em> by default.
            </h2>
          </div>
        </header>

        <div className="about-grid">
          <div className="about-copy">
            <p className="reveal">
              I&rsquo;m a Full-Stack Web Developer who enjoys turning ideas into functional, meaningful
              digital experiences.
            </p>
            <p className="reveal" style={{ "--d": 1 } as CSSProperties}>
              I love building things for the web, exploring how technology works behind the scenes, and
              solving problems through code. From designing clean, responsive interfaces to developing
              backend systems and working with databases, I enjoy every part of the development process.
            </p>
            <p className="reveal" style={{ "--d": 2 } as CSSProperties}>
              Currently, I&rsquo;m pursuing a degree in Computer Science while continuously improving my
              development skills through hands-on projects and real-world problem solving.
            </p>
            <p className="reveal" style={{ "--d": 3 } as CSSProperties}>
              I believe the best way to learn is to build, experiment, make mistakes, and keep improving.
            </p>
            <p className="signature reveal" style={{ "--d": 4 } as CSSProperties}>
              &mdash; Rehat
            </p>

            <div className="toolkit reveal" style={{ "--d": 5 } as CSSProperties}>
              <span className="mono-label">Daily toolkit</span>
              <div className="chips">
                {[
                  "TypeScript",
                  "React",
                  "Next.js",
                  "Node.js",
                  "MongoDB",
                  "Tailwind CSS",
                  "REST APIs",
                  "Git",
                  "Docker",
                  "Figma",
                  "Prisma",
                  "Vitest",
                ].map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          </div>

          <aside className="now-card reveal" aria-label="Current status">
            <div className="now-card-head">
              <span className="mono-label">Currently</span>
              <span className="status-pill">
                <span className="status-dot" /> Available
              </span>
            </div>
            <ul className="now-list">
              <li>
                <span>Location</span>
                <span>
                  {site.profile.location} &middot; <Clock />
                </span>
              </li>
              <li>
                <span>Role</span>
                <span>{site.profile.role}</span>
              </li>
              <li>
                <span>Building</span>
                <span>Products for the web, end to end</span>
              </li>
              <li>
                <span>Focus</span>
                <span>Web apps &middot; APIs &middot; Interfaces</span>
              </li>
              <li>
                <span>Availability</span>
                <span>Open to select projects</span>
              </li>
            </ul>
            <div className="now-card-foot">
              <a className="text-link" href="#contact">
                Start a conversation
              </a>
              <span aria-hidden="true">↗</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
