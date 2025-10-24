import { AdvantageSimulator } from "../components/AdvantageSimulator";
import { MetricCard } from "../components/MetricCard";
import { SectionHeading } from "../components/SectionHeading";

const metrics = [
  { label: "Latency Collapse", value: "31 ms", descriptor: "Median response under contested load" },
  { label: "Context Reservoir", value: "2.6M tokens", descriptor: "Active reasoning window" },
  { label: "Continuity", value: "> 99.2%", descriptor: "Cross-shard alignment stability" }
];

const featureMatrix = [
  {
    title: "Adaptive Grok Mesh",
    copy:
      "Mesh topology that reallocates reasoning density to whichever signal vector is spiking in real time without cold-start penalties.",
    bullets: ["Thread-aware routing fabric", "Self-healing consensus arbitration", "Latency-tuned inference shards"]
  },
  {
    title: "Perception Fusion Core",
    copy:
      "Multi-modal streams are fused through weighted resonance so Grok can reason over text, telemetry, and human-in-the-loop cues simultaneously.",
    bullets: ["Dual-attention sensory graph", "Signal anomaly amplification", "Operator-in-the-loop grounding"]
  },
  {
    title: "Strategic Command Surface",
    copy:
      "A cinematic interface that renders probability cones, commitments, and contingency trees as living data so operators never lose situational context.",
    bullets: ["Holographic narrative engine", "Scenario stitching autopilot", "Exec-ready reporting modes"]
  }
];

const protocolPillars = [
  {
    title: "Signal Compression",
    description: "Distills multi-orbit data streams into compact, actionable missions in under 90 seconds."
  },
  {
    title: "Edge Cohesion",
    description: "Synchronizes dispersed talent, models, and agents through durable Grok-native contracts."
  },
  {
    title: "Kinetic Feedback",
    description: "Loops real-world effects back into the cognitive mesh to continuously refine trajectories."
  }
];

const timeline = [
  {
    phase: "Ignition",
    heading: "Deploy context amplifiers",
    detail: "Prime Grok with your operations DNA, partner graph, and risk envelope."
  },
  {
    phase: "Resonance",
    heading: "Cross-link your intelligence",
    detail: "Grok reconciles fractured silos into a living knowledge matrix and exposes controllable APIs."
  },
  {
    phase: "Acceleration",
    heading: "Launch super heavy initiatives",
    detail: "Set autonomous agendas and let Grok orchestrate teams, agents, and infrastructure."
  }
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero__badge">Quantum-grade strategic intelligence</div>
        <h1>Super Heavy Grok Advantage</h1>
        <p>
          Orchestrate missions at the speed of thought. Grok absorbs volatile signal clusters, harmonizes human and
          synthetic cognition, and projects decisive outcomes without turbulence.
        </p>
        <div className="hero__actions">
          <a className="button button--primary" href="#launch">
            Initiate the Advantage
          </a>
          <a className="button button--ghost" href="#protocol">
            Inspect Protocol Layers
          </a>
        </div>
        <div className="hero__metrics">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>
      </section>

      <AdvantageSimulator />

      <section className="panel" id="launch">
        <SectionHeading
          eyebrow="IMMERSIVE SURFACE"
          title="See the advantage before it happens"
          copy="Every pixel is tuned to broadcast intent, readiness, and momentum. You get mission clarity, risk contours, and precise counter-moves in a single glance."
          align="center"
        />
        <div className="feature-grid">
          {featureMatrix.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
              <ul>
                {feature.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="panel panel--split" id="protocol">
        <div className="panel__content">
          <SectionHeading
            eyebrow="GROK PROTOCOL"
            title="An operational doctrine built for decisive advantage"
            copy="Super heavy advantage happens when perception, cognition, and execution lock into resonance. The Grok protocol creates that resonance and keeps it stable."
          />
          <div className="pillar-grid">
            {protocolPillars.map((pillar) => (
              <div className="pillar" key={pillar.title}>
                <div className="pillar__orb" aria-hidden="true" />
                <h4>{pillar.title}</h4>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="panel__aside">
          <div className="stack">
            {timeline.map((item) => (
              <div className="stack__item" key={item.phase}>
                <span className="stack__phase">{item.phase}</span>
                <h5>{item.heading}</h5>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="panel panel--cta">
        <SectionHeading
          eyebrow="ZERO GRAVITY HANDSHAKE"
          title="Fuse Grok into your operational lattice"
          copy="Spin up a command surface in under seven days. Grok plugs into your data plane, engages your teams, and weaponizes insight with radical precision."
          align="center"
        />
        <div className="cta-box">
          <p>
            Submit a mission dossier and we will configure a Grok flight deck tailored to your risk profile, velocity
            targets, and market theatre.
          </p>
          <a className="button button--primary" href="mailto:command@supergrok.io">
            Transmit Mission Brief
          </a>
        </div>
      </section>
    </main>
  );
}
