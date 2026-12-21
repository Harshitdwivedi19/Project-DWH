import Link from "next/link";
import { ArrowUpRight, ArrowRight, Code2, Layers3, Workflow, Cloud } from "lucide-react";

const services = [
  { number: "01", title: "Digital experiences", description: "Websites and interfaces that make your business easier to discover and use.", Icon: Layers3 },
  { number: "02", title: "Custom software", description: "Purpose-built applications, platforms and tools for the way you work.", Icon: Code2 },
  { number: "03", title: "Intelligent automation", description: "Practical AI integrations that simplify repetitive workflows.", Icon: Workflow },
  { number: "04", title: "Cloud engineering", description: "Reliable infrastructure designed to support your next stage of growth.", Icon: Cloud },
];
export default function Home() {
  return (
    <main className="studio-home">
      <section className="studio-hero">
        <div className="studio-shell studio-hero-grid">
          <div className="studio-intro">
            <p className="studio-kicker"><span className="studio-dot"/> Independent digital engineering studio</p>
            <h1>Make what&apos;s<br/>next <span>matter.</span></h1>
            <p className="studio-lead">We turn complex ideas into beautifully simple digital experiences. Designed with intent. Engineered to last.</p>
            <div className="studio-actions"><Link className="studio-button" href="/contact">Start a project <ArrowUpRight size={19}/></Link><Link className="studio-text-link" href="/services">Explore our expertise <ArrowRight size={16}/></Link></div>
          </div>
          <div className="studio-art" aria-hidden="true">
            <div className="studio-orbit studio-orbit-a"/><div className="studio-orbit studio-orbit-b"/><div className="studio-orbit studio-orbit-c"/>
            <div className="studio-art-caption"><span>FIG. 01 / FORM & FUNCTION</span><span>DWH — DIGITAL SYSTEMS</span></div>
          </div>
        </div>
        <div className="studio-shell studio-hero-foot"><span>DESIGN. DEVELOPMENT. ENGINEERING.</span><span>BUILT WITH PURPOSE.</span></div>
      </section>
      <section className="studio-shell studio-services">
        <div className="studio-section-head"><p className="studio-kicker">01 / Our expertise</p><h2>Ideas into impact.</h2><p>From the first sketch to the final deployment, we bring design and engineering together.</p></div>
        <div className="studio-service-grid">{services.map(({number,title,description,Icon})=><Link href="/services" className="studio-service" key={number}><div className="studio-card-top"><Icon size={28} strokeWidth={1.4}/><span>{number}</span></div><h3>{title}</h3><p>{description}</p><ArrowUpRight size={20} className="studio-card-arrow"/></Link>)}</div>
      </section>
      <section className="studio-shell studio-process"><p className="studio-kicker">02 / How we work</p><div><h2>Clarity at every step.</h2><p>Understand the problem. Design the right solution. Build carefully, test thoroughly and keep improving.</p><Link href="/about" className="studio-text-link">Meet the studio <ArrowUpRight size={17}/></Link></div></section>
      <section className="studio-shell studio-end"><p className="studio-kicker">03 / Let's collaborate</p><h2>Something worth building?</h2><Link href="/contact" className="studio-button">Tell us about it <ArrowUpRight size={19}/></Link></section>
    </main>
  );
}
