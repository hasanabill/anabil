import { FiAward, FiBookOpen } from "react-icons/fi";
import { achievements, education, experience, skills } from "@/data/portfolio";

export default function Profile() {
  return (
    <>
      <section id="about" className="block-section split">
        <h2>About me<span>.</span></h2>
        <div className="bio">
          <p className="arabic" lang="ar" dir="rtl">لا إله إلا الله محمد رسول الله</p>
          <p>
            Alhamdulillah, I’m grateful to be able to build things that help
            people. My faith shapes the problems I choose to work on and how
            I use technology to serve the ummah.
          </p>
          <p>
            I work mostly with React, Node.js, Express and MongoDB. I
            co-founded a platform for learning to code in Bangla and built Items and
            Ideas, an Amazon affiliate site, for an Upwork client.
          </p>
          <details>
            <summary>Beyond the screen</summary>
            <p>
              I enjoy competitive programming, experimenting with sensors and
              voice assistants, and learning about cybersecurity. Away from
              the keyboard, I study Islam, philosophy, history and world civilizations.
            </p>
          </details>
          <div className="education">
            <p className="label"><FiBookOpen /> Education</p>
            {education.map(({ program, institution, current, details }) => (
              <div key={program} className="mt-6">
                <h3>{program}</h3>
                <p>{institution}</p>
                {current && <p className="label mt-2"><span className="signal" /> Currently studying</p>}
                {details && <p>{details}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="experience" className="block-section split">
        <h2>Experience<span>.</span></h2>
        <div>
          {experience.map((job) => (
            <article className="job" key={job.organisation}>
              <p className="label">{job.period}</p>
              <h3>{job.role}</h3>
              <p>{job.organisation} · Dhaka</p>
              <p className="muted">{job.description}</p>
            </article>
          ))}
          <details className="awards">
            <summary><FiAward /> Competitions &amp; awards</summary>
            <dl>
              {achievements.map(([name, result]) => (
                <div key={name}><dt>{name}</dt><dd>{result}</dd></div>
              ))}
            </dl>
          </details>
        </div>
      </section>
      <section id="skills" className="block-section split">
        <h2>Skills<span>.</span></h2>
        <dl className="skills">
          {skills.map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd className="tags">
                {items.split(", ").map((item) => <span key={item}>{item}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
