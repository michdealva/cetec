import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Workflow,
  Cpu,
  Bug,
  Lock,
  Activity,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Plane,
  Rocket,
  LineChart,
  CheckCircle2,
} from "lucide-react";

// -------------------------------------------------------------
// CETEC — Critical Systems Engineering for Safer Aircraft
// One-file, production-ready landing page using React + Tailwind.
// Palette applied: Navy + Orange to match brand logo
// -------------------------------------------------------------

const nav = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Case Studies", href: "#cases" },
  { label: "Standards", href: "#standards" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    icon: ShieldCheck,
    title: "Safety & Certification",
    points: ["DO-178C / DO-254", "ARP4754A / ARP4761", "DAL A–D compliance"],
  },
  {
    icon: Workflow,
    title: "Systems Engineering & MBSE",
    points: [
      "SysML (Cameo/Capella)",
      "Requirements & traceability",
      "Architecture & trade studies",
    ],
  },
  {
    icon: Cpu,
    title: "Avionics & Integration",
    points: ["ARINC 429/664 (AFDX)", "CAN / RS-485", "Sensor & bus integration"],
  },
  { icon: Bug, title: "Verification & Validation", points: ["SIL/HIL test rigs", "Automated test (CI)", "IV&V"] },
  { icon: Lock, title: "Aviation Cybersecurity", points: ["DO-326A / DO-356A", "Threat modeling", "Secure architectures"] },
  { icon: Activity, title: "Reliability & RAMS", points: ["FMEA/FMECA", "Fault trees", "Safety cases"] },
];

const steps = [
  { title: "Discovery", desc: "Clarify objectives, constraints, and regulatory targets." },
  { title: "Architecture", desc: "Model the system, interfaces, and safety requirements." },
  { title: "Safety Analysis", desc: "Perform FHA, FTA, FMEA/FMECA; define DAL and mitigations." },
  { title: "Implementation", desc: "Develop components with full requirements traceability." },
  { title: "V&V", desc: "Execute SIL/HIL, unit/integration/system tests; automate CI." },
  { title: "Certification", desc: "Package evidence and liaise with authorities/DERs." },
];

const cases = [
  {
    badge: "DAL A SW",
    title: "Next‑Gen Autopilot Flight Software",
    bullets: [
      "100% requirements traceability",
      "2.3× test throughput with CI",
      "Certification data pack delivered",
    ],
  },
  {
    badge: "UAM",
    title: "eVTOL Flight‑Controls Safety Case",
    bullets: [
      "ARP4761 safety assessments",
      "Fault‑tolerant architecture",
      "Accepted by certification authority",
    ],
  },
  {
    badge: "Avionics",
    title: "AFDX Network Integration for Mission System",
    bullets: [
      "Latency budget met (<2 ms hop)",
      "Interoperability across 4 LRUs",
      "Robust EMI/EMC test plan",
    ],
  },
];

const standards = [
  "ARP4754A",
  "ARP4761",
  "DO-178C",
  "DO-254",
  "DO-326A",
  "DO-356A",
  "DO-160G",
  "ED-79A/ED-135",
];

const logoSrc = "/mnt/data/a-minimalist-logo-design-with-a-dark-nav_fP_vR29bRCaf5mjC7e7uLQ_iBgL4AFHSUyacwH9-tJHRw.png";

export default function CETECWebsite() {
  return (
    <div className="min-h-screen bg-[#0d1228] text-slate-50">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-[#0d1228]/60 bg-[#0d1228]/80 border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <img src={logoSrc} alt="CETEC Aerospace Consulting" className="h-8 w-auto object-contain" />
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-slate-300 hover:text-white transition">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-2xl border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-sm font-medium text-orange-300 hover:bg-orange-400/20 transition shadow-sm"
          >
            <Mail className="h-4 w-4" /> Get in touch
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_50%_-10%,rgba(251,146,60,0.12),transparent),radial-gradient(40rem_30rem_at_80%_20%,rgba(251,146,60,0.07),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs text-slate-300">
                <Plane className="h-3.5 w-3.5" /> Critical Systems Engineering
              </div>
              <img src={logoSrc} alt="CETEC Aerospace Consulting logo" className="h-10 md:h-12 w-auto" />
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
                Safer aircraft through rigorous <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-amber-400">systems engineering</span>
              </h1>
              <p className="text-slate-300 max-w-xl">
                CETEC partners with aerospace teams to design, verify, and certify mission‑critical avionics and flight software—meeting standards like DO‑178C, DO‑254, ARP4754A, and ARP4761.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-400 px-5 py-3 font-medium text-slate-900 hover:opacity-90 transition shadow-lg shadow-orange-400/20">
                  Book a consultation <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-800 px-5 py-3 font-medium text-slate-200 hover:bg-slate-900/50 transition">
                  Explore capabilities
                </a>
              </div>
              <div className="pt-6 text-xs text-slate-400">
                Trusted by teams across airframers, UAM, MRO, and defense labs.
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="relative rounded-3xl border border-slate-800 bg-slate-900/50 p-6 shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <MetricCard icon={Rocket} label="Programs supported" value="25+" />
                  <MetricCard icon={ShieldCheck} label="Cert packages" value="12" />
                  <MetricCard icon={LineChart} label="Test throughput" value="2.3×" />
                  <MetricCard icon={Cpu} label="HIL benches" value="6" />
                </div>
                <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
                  <h3 className="text-sm font-medium flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-orange-300"/> Compliance focus</h3>
                  <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-300">
                    {standards.map((s) => (
                      <li key={s} className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-orange-300"/> {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Capabilities</h2>
            <p className="text-slate-300 mt-2 max-w-2xl">From concepts to certification, our team plugs into your program where you need us most.</p>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-2xl border border-slate-800 px-4 py-2 text-sm hover:bg-slate-900/50">Request scope & estimate</a>
        </div>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-sm hover:shadow-md hover:shadow-slate-900/40"
            >
              <div className="flex items-center gap-3">
                <s.icon className="h-5 w-5 text-orange-300" />
                <h3 className="font-medium">{s.title}</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2"><div className="mt-1 h-1.5 w-1.5 rounded-full bg-orange-300"/> {p}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">How we work</h2>
        <div className="mt-8 grid lg:grid-cols-3 gap-5">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-orange-400/25 to-amber-400/25 flex items-center justify-center text-sm font-semibold text-orange-200">
                  {i + 1}
                </div>
                <h3 className="font-medium">{step.title}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-300">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section id="cases" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Selected case studies</h2>
            <p className="text-slate-300 mt-2 max-w-2xl">Evidence that moves programs forward—on schedule and on budget.</p>
          </div>
        </div>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cases.map((c) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
            >
              <span className="inline-flex w-fit items-center rounded-full border border-slate-800 bg-slate-950 px-2 py-1 text-[10px] uppercase tracking-wide text-slate-300">{c.badge}</span>
              <h3 className="mt-3 font-medium">{c.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2"><div className="mt-1 h-1.5 w-1.5 rounded-full bg-orange-300"/> {b}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Standards */}
      <section id="standards" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-orange-300" />
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight">Standards & Domains</h2>
          </div>
          <div className="mt-5 grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-slate-200">We work to:</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {standards.map((s) => (
                  <span key={s} className="rounded-full border border-slate-800 bg-slate-950 px-3 py-1 text-xs text-slate-300">{s}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-slate-200">Domains:</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Flight controls", "Navigation & sensors", "Power & environment (DO-160)", "Connectivity & data", "UAM/eVTOL", "UAS/defense"].map((d) => (
                  <span key={d} className="rounded-full border border-slate-800 bg-slate-950 px-3 py-1 text-xs text-slate-300">{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Let’s talk about your program</h2>
            <p className="text-slate-300 mt-3">Tell us about your aircraft, system, and certification targets. We’ll propose a practical plan within your constraints.</p>
            <div className="mt-6 space-y-3 text-sm">
              <a href="mailto:hello@cetec.aero" className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 hover:bg-slate-900/70">
                <Mail className="h-4 w-4 text-orange-300" /> hello@cetec.aero
              </a>
              <a href="tel:+1-555-0123" className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 hover:bg-slate-900/70">
                <Phone className="h-4 w-4 text-orange-300" /> +1 (555) 0123
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3">
                <MapPin className="h-4 w-4 text-orange-300" /> Global / Remote‑first
              </div>
            </div>
            <div className="mt-6 text-xs text-slate-400">Prefer Spanish? Podemos atenderte en español.</div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="text-lg font-medium">Quick brief</h3>
            <form className="mt-4 grid gap-4">
              <input className="w-full rounded-2xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-400/40" placeholder="Name" />
              <div className="grid sm:grid-cols-2 gap-4">
                <input className="w-full rounded-2xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-400/40" placeholder="Email" type="email" />
                <input className="w-full rounded-2xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-400/40" placeholder="Company" />
              </div>
              <select className="w-full rounded-2xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-400/40">
                <option>What do you need help with?</option>
                <option>Safety & certification</option>
                <option>Systems engineering / MBSE</option>
                <option>Avionics integration</option>
                <option>Verification & validation</option>
                <option>Cybersecurity</option>
              </select>
              <textarea className="min-h-[120px] w-full rounded-2xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-400/40" placeholder="Briefly describe the aircraft/system and certification target" />
              <button type="button" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-400 px-5 py-3 font-medium text-slate-900 hover:opacity-90 transition shadow-lg shadow-orange-400/20">
                Send brief <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-[11px] text-slate-400">By submitting, you agree to be contacted about your inquiry.</p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={logoSrc} alt="CETEC Aerospace Consulting" className="h-6 w-auto object-contain" />
          </div>
          <p className="text-slate-400">© {new Date().getFullYear()} CETEC. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-300">
            <a className="hover:text-white" href="#standards">Standards</a>
            <a className="hover:text-white" href="#services">Capabilities</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-orange-300" />
        <span className="text-xs text-slate-300">{label}</span>
      </div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}
