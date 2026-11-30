import { Section, Reveal } from "./primitives";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={
        <>
          I&apos;d rather replace a boring process
          <br />
          than demo a clever model.
        </>
      }
      intro={
        <>
          A lot of AI work stops at a prototype in a notebook. What I enjoy is the part after:
          taking a repetitive business process, wrapping it in a queue and a database, and letting
          it run until someone forgets it was ever manual.
        </>
      }
    >
      <div className="grid gap-10 md:grid-cols-12 md:gap-14">
        <Reveal className="md:col-span-7">
          <div className="space-y-6 text-[15.5px] leading-relaxed text-muted-foreground">
            <p>
              Most of my work sits behind the API: Python services, background workers, and
              integrations with the systems businesses already run on. I like a well-designed
              backend with clear boundaries, honest retries, and logs you can trust when something
              goes wrong.
            </p>
            <p>
              AI is a tool inside that. Voice agents, SMS agents and scoring pipelines earn their
              keep when they replace hours of human work per week. I care about how a system fails:
              human handoff when the AI is unsure, duplicate protection, retries and testing on real
              conversations before going live.
            </p>
            <p>
              At Axioware I&apos;ve built an AI calling platform that has placed 5,400+ calls to
              Salesforce leads, an AI sponsorship-matching SaaS, a five-workflow n8n call and SMS
              system, an appointment receptionist for a clinic, and a desktop call-coach prototype.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-5">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {[
              ["Based in", "Pakistan · Remote"],
              ["Working on", "AI calling, SMS agents, backend systems"],
              ["Comfortable with", "0 to 1 builds, production support"],
              ["Not interested in", "Chatbot demos with no path to prod"],
            ].map(([k, v]) => (
              <li
                key={k}
                className="grid grid-cols-[110px_1fr] gap-6 py-4 font-mono-tight text-[12px]"
              >
                <span className="uppercase tracking-[0.16em] text-subtle">{k}</span>
                <span className="text-foreground">{v}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}