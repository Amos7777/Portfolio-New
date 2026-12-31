import { useState } from "react";
import { profile, endpoints, experience } from "./data.js";

export default function App() {
  const [path, setPath] = useState("/about");

  return (
    <main>
      <header>
        <h1>{profile.name}</h1>
        <p>{profile.intro}</p>
      </header>

      <section className="api" aria-label="Profile explorer">
        <div className="tabs">
          {Object.keys(endpoints).map((key) => (
            <button key={key} aria-pressed={key === path} onClick={() => setPath(key)}>
              GET {key}
            </button>
          ))}
        </div>
        <pre aria-live="polite">{JSON.stringify(endpoints[path], null, 2)}</pre>
      </section>

      <section>
        <h2>Experience</h2>
        {experience.map((job) => (
          <article key={job.place}>
            <h3>{job.role}, {job.place}</h3>
            <p>{job.note}</p>
          </article>
        ))}
      </section>

      <footer>
        <h2>Get in touch</h2>
        <a href={`mailto:${profile.email}`}>Email me</a>
        <a href={profile.github}>See my GitHub</a>
      </footer>
    </main>
  );
}
