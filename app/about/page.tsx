import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "About · Andrew Diab",
    description: "Embedded and mobile software engineer based in Windermere, FL.",
};

export default function AboutPage() {
    return (
        <main className="shell">
            <header className="hero">
                <h1 className="hero__title" style={{ fontSize: "2.5rem" }}>
                    About Me
                </h1>
                <p className="hero__line">
                    I'm a computer engineering student and developer with a passion for building systems that connect the physical and digital worlds.
                </p>
            </header>

            <section className="section">
                <div className="section__header">
                    <h2 className="section__title">Background</h2>
                </div>
                <div style={{ display: "grid", gap: "1.5rem", color: "var(--accent-secondary)", lineHeight: "1.7" }}>
                    <p>
                        I'm currently pursuing my B.S. in Computer Engineering at Purdue University (ECE 4+1 program). My journey started with a curiosity for how things work under the hood—from the silicon to the screen.
                    </p>
                    <p>
                        Over the years, I've honed my skills in embedded systems, mobile development, and secure API design. I love working on projects that require a deep understanding of hardware constraints while delivering a seamless user experience.
                    </p>
                    <p>
                        When I'm not coding, you can find me exploring new tech, tinkering with microcontrollers, or enjoying the outdoors in Florida.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="section__header">
                    <h2 className="section__title">Technical Skills</h2>
                </div>
                <div style={{ display: "grid", gap: "2rem" }}>
                    <div>
                        <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem", color: "var(--text)" }}>Languages</h3>
                        <div className="project-item__tags">
                            {["Swift", "C", "C++", "Python", "TypeScript", "JavaScript", "SQL", "Verilog"].map(skill => (
                                <span key={skill} style={{
                                    padding: "0.5rem 1rem",
                                    background: "var(--surface)",
                                    border: "1px solid var(--line)",
                                    borderRadius: "8px",
                                    color: "var(--text)",
                                    fontSize: "0.9rem"
                                }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem", color: "var(--text)" }}>Frameworks & Tools</h3>
                        <div className="project-item__tags">
                            {["SwiftUI", "UIKit", "React", "Next.js", "Node.js", "Git", "Docker", "Firebase", "AWS"].map(skill => (
                                <span key={skill} style={{
                                    padding: "0.5rem 1rem",
                                    background: "var(--surface)",
                                    border: "1px solid var(--line)",
                                    borderRadius: "8px",
                                    color: "var(--text)",
                                    fontSize: "0.9rem"
                                }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem", color: "var(--text)" }}>Hardware & Embedded</h3>
                        <div className="project-item__tags">
                            {["STM32", "ESP32", "Arduino", "I2C/SPI/UART", "RTOS", "PCB Design", "Oscilloscopes", "Logic Analyzers"].map(skill => (
                                <span key={skill} style={{
                                    padding: "0.5rem 1rem",
                                    background: "var(--surface)",
                                    border: "1px solid var(--line)",
                                    borderRadius: "8px",
                                    color: "var(--text)",
                                    fontSize: "0.9rem"
                                }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="section__header">
                    <h2 className="section__title">Experience</h2>
                </div>
                <div className="project-timeline__list">
                    <article className="project-item" style={{ gridTemplateColumns: "1fr" }}>
                        <div className="project-item__body">
                            <div className="project-item__meta">
                                <h3>Product Lead & iOS Engineer</h3>
                                <span>Reef · August 2025 - Present</span>
                            </div>
                            <p>
                                Leading the product vision and iOS implementation for a private social app. Pivoted from a betting platform to a "Moments" based social space.
                            </p>
                            <ul className="project-item__tags">
                                <li>SwiftUI</li>
                                <li>Product Management</li>
                                <li>System Design</li>
                            </ul>
                        </div>
                    </article>

                    <article className="project-item" style={{ gridTemplateColumns: "1fr" }}>
                        <div className="project-item__body">
                            <div className="project-item__meta">
                                <h3>Undergraduate Researcher</h3>
                                <span>Purdue University · Jan 2024 - May 2025</span>
                            </div>
                            <p>
                                Worked on perception systems and sensor fusion algorithms for autonomous vehicles.
                            </p>
                            <ul className="project-item__tags">
                                <li>Python</li>
                                <li>C++</li>
                                <li>ROS</li>
                            </ul>
                        </div>
                    </article>
                </div>
            </section>
        </main>
    );
}
