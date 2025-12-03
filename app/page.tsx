import Link from "next/link";
import { getAllProjectMetadata } from "@/lib/projects";
import { ProjectFeed } from "@/components/ProjectFeed";

export default async function Home() {
  const projects = await getAllProjectMetadata();
  return (
    <main className="shell" id="hero">
      <section className="hero">
        <div className="hero__header">
          <span aria-hidden="true" className="hero__prompt">
            &gt;
          </span>
          <h1 className="hero__title">
            <span className="hero__name">Andrew Diab</span>
            <span className="hero__cursor" aria-hidden="true" />
          </h1>
        </div>
        <p className="hero__line">
          Embedded and mobile software engineer building privacy-conscious, reliable experiences.
        </p>
        <p className="hero__line">
          Purdue ECE 4+1 student focused on Swift/SwiftUI, Python, and C/C++ across sensors, DMA/ADC, and real-time data.
        </p>
        <p className="hero__line">
          Leading projects like Rysk and CRAMS while exploring perception systems and secure APIs.
        </p>
      </section>

      <section className="terminal">
        <div className="terminal__header">
          <div className="terminal__controls">
            <span className="terminal__dot terminal__dot--red"></span>
            <span className="terminal__dot terminal__dot--yellow"></span>
            <span className="terminal__dot terminal__dot--green"></span>
          </div>
        </div>
        <div className="terminal__body">
          <div className="terminal__line">
            <span className="terminal__prompt">&gt;</span>
            <span className="terminal__text">Andrew.location</span>
          </div>
          <div className="terminal__output">&quot;Windermere, FL&quot;</div>

          <div className="terminal__line">
            <span className="terminal__prompt">&gt;</span>
            <span className="terminal__text">Andrew.contact</span>
          </div>
          <div className="terminal__output">
            [&quot;<a href="tel:+14074634270">+1&nbsp;(407)&nbsp;463-4270</a>&quot;, &quot;<a href="mailto:andrewsamdiab@gmail.com">andrewsamdiab@gmail.com</a>&quot;, &quot;<a href="https://linkedin.com/in/andrew-diab-4b54b91a5" target="_blank" rel="noopener noreferrer">LinkedIn</a>&quot;, &quot;<a href="https://github.com/andrew1ooo" target="_blank" rel="noopener noreferrer">GitHub</a>&quot;]
          </div>

          <div className="terminal__line">
            <span className="terminal__prompt">&gt;</span>
            <span className="terminal__text">Andrew.resume</span>
          </div>
          <div className="terminal__output">
            &quot;<a href="/andrew-diab-resume.pdf" target="_blank" rel="noopener noreferrer">andrew-diab-resume.pdf</a>&quot;
          </div>

          <div className="terminal__line">
            <span className="terminal__prompt">&gt;</span>
            <span className="terminal__text">Andrew.interests</span>
          </div>
          <div className="terminal__output">
            [&quot;mobile &amp; embedded systems&quot;, &quot;privacy-conscious UX&quot;, &quot;real-time telemetry&quot;, &quot;secure APIs&quot;]
          </div>

          <div className="terminal__line">
            <span className="terminal__prompt">&gt;</span>
            <span className="terminal__text">Andrew.education</span>
          </div>
          <div className="terminal__output">
            &quot;Purdue University — B.S. Computer Engineering (ECE 4+1) — Expected May 2026&quot;
          </div>

          <div className="terminal__line">
            <span className="terminal__prompt">&gt;</span>
            <span className="terminal__text">Andrew.languages</span>
          </div>
          <div className="terminal__output">
            [&quot;Swift/SwiftUI&quot;, &quot;Python&quot;, &quot;C/C++&quot;, &quot;JavaScript&quot;, &quot;MATLAB&quot;, &quot;LabVIEW&quot;]
          </div>

          <div className="terminal__line">
            <span className="terminal__prompt">&gt;</span>
            <span className="terminal__cursor"></span>
          </div>
        </div>
      </section>

      <ProjectFeed projects={projects} />


    </main>
  );
}
