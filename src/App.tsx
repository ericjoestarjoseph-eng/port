import { FormEvent, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Maximize2,
  Send,
} from 'lucide-react';
import AsciiGraphicsCanvas from './components/AsciiGraphicsCanvas';
import IplArchitecturePreview from './components/IplArchitecturePreview';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type CertificationCategory,
  EDUCATION,
  PROFILE,
  PROJECTS,
  PROOF_METRICS,
  type ProjectItem,
  RESUME_PDF_PATH,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from './data/portfolioData';

const CERT_FILTERS: CertificationCategory[] = [
  'All',
  'Data Science',
  'CS & AI',
  'Entrepreneurship',
];

const HERO_PILLARS = [
  {
    id: 'systems',
    index: '01',
    title: 'Systems & Procedural C',
    detail: '2D character-array graphics engine with circle, rectangle, line, and triangle rasterization.',
    meta: 'C · Memory Arrays · Discrete Geometry',
    target: '#projects',
  },
  {
    id: 'web',
    index: '02',
    title: 'Full-Stack Web Applications',
    detail: 'Multi-page React Router interfaces backed by structured Supabase relational storage.',
    meta: 'React · React Router · JavaScript · Supabase',
    target: '#projects',
  },
  {
    id: 'ai-data',
    index: '03',
    title: 'Data Science & AI Agents',
    detail: 'IBM-certified Python data pipelines (Pandas, NumPy, Matplotlib) and HackerRank Orchestrate AI agent.',
    meta: 'Python · Data Analysis · AI Agents',
    target: '#credentials',
  },
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [certFilter, setCertFilter] = useState<CertificationCategory>('All');
  const [activePillar, setActivePillar] = useState<string>(HERO_PILLARS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageTopic, setMessageTopic] = useState('Internship Opportunity');
  const [messageBody, setMessageBody] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const filteredCertifications =
    certFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === certFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageBody.trim()) {
      setFormNotice('Please fill in your name, email address, and message before continuing.');
      return;
    }
    const subject = encodeURIComponent(`[Portfolio] ${messageTopic} — ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\nTopic: ${messageTopic}\n\n${messageBody.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice('Your default email client has been prepared with this message.');
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Hero Split */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-sm font-medium text-[#475569]">{PROFILE.kicker}</p>
                <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4.3vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A] [text-wrap:balance]">
                  {PROFILE.headline}
                </h1>
                <p className="mt-5 max-w-[64ch] text-base leading-relaxed text-[#475569]">
                  {PROFILE.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Explore Projects
                  <ArrowDown className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <FileText className="h-4 w-4 text-[#475569]" />
                  View Resume PDF
                </button>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-[#475569] underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#0F172A] hover:decoration-[#2563EB] whitespace-nowrap shrink-0"
                >
                  Contact
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <div className="border-b border-[#F1F5F9] pb-4">
                  <p className="text-xs font-medium text-[#64748B]">Engineering Focus</p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#0F172A]">
                    Core Capabilities &amp; Work
                  </h2>
                </div>

                <div className="my-4 divide-y divide-[#F1F5F9]">
                  {HERO_PILLARS.map((pillar) => {
                    const isSelected = pillar.id === activePillar;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => setActivePillar(pillar.id)}
                        className="w-full py-3.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span
                            className={`font-display text-base font-semibold transition-colors ${
                              isSelected ? 'text-[#2563EB]' : 'text-[#0F172A]'
                            }`}
                          >
                            {pillar.index}. {pillar.title}
                          </span>
                          <a
                            href={pillar.target}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#2563EB] whitespace-nowrap shrink-0"
                          >
                            Jump
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                          {pillar.detail}
                        </p>
                        <p className="mt-1.5 font-mono text-xs text-[#64748B]">{pillar.meta}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-4 text-xs text-[#475569]">
                  <span>{PROFILE.location}</span>
                  <a
                    href={SOCIAL_LINKS[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0F172A] hover:text-[#2563EB]"
                  >
                    {SOCIAL_LINKS[0].handle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Proof Strip */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {PROOF_METRICS.map((metric, idx) => (
              <div
                key={metric.value}
                className={`p-5 sm:p-6 ${
                  idx === 1 ? 'sm:border-l sm:border-[#E2E8F0]' : ''
                } ${idx >= 2 ? 'sm:border-t sm:border-[#E2E8F0] lg:border-t-0' : ''} ${
                  idx === 3 ? 'sm:border-l sm:border-[#E2E8F0]' : ''
                }`}
              >
                <p className="font-display text-lg font-bold tracking-tight text-[#0F172A] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 01. About & Education */}
        <section id="about" className="border-t border-[#E2E8F0] py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#2563EB]">01. Introduction &amp; Education</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl [text-wrap:balance]">
                Computer Science foundation in AI, algorithms, and systems.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Combining academic grounding in Artificial Intelligence and Machine Learning at REVA
                University with hands-on software engineering across C, Python, React, and Supabase.
              </p>

              <div className="mt-6 space-y-2 border-t border-[#E2E8F0] pt-5 text-sm text-[#475569]">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#64748B]" />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#64748B]" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[#0F172A] underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#2563EB] hover:decoration-[#2563EB]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F1F5F9] pb-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                      <GraduationCap className="h-4 w-4 text-[#2563EB]" />
                      <span>Undergraduate Degree</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#0F172A]">
                      {EDUCATION.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#334155]">{EDUCATION.degree}</p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-mono text-sm font-medium text-[#0F172A] tabular-nums">
                      {EDUCATION.expectedGraduation}
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748B]">{EDUCATION.location}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium text-[#64748B]">Core Study &amp; Practice Tracks</p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {EDUCATION.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-lg border border-[#F1F5F9] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#334155]"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#F1F5F9] pt-5">
                  <p className="text-xs font-medium text-[#64748B]">Developer Profiles</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {SOCIAL_LINKS.map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] px-3.5 py-2 transition-colors duration-150 hover:border-[#2563EB]"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0F172A]">{link.label}</p>
                          <p className="truncate font-mono text-xs text-[#64748B]">{link.handle}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#2563EB]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Technical Skills */}
        <section id="skills" className="border-t border-[#E2E8F0] py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#2563EB]">02. Technical Skills</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Languages, frameworks, and analytical tooling.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#64748B]">
              Verified technologies applied across academic coursework, personal builds, and IBM
              certified data science tracks.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                    {group.category}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{group.summary}</p>
                </div>

                <div className="mt-5 border-t border-[#F1F5F9] pt-4">
                  <p className="font-mono text-sm font-medium leading-relaxed text-[#0F172A]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03. Selected Projects */}
        <section id="projects" className="border-t border-[#E2E8F0] py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#2563EB]">03. Selected Projects</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Interactive software and full-stack builds.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#64748B]">
              Try the live 2D character-array canvas simulator or inspect the React Router and
              Supabase architecture directly below.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {/* Project 01 */}
            <article className="grid gap-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#64748B]">
                  {PROJECTS[0].number} · {PROJECTS[0].stack.join(' · ')} · {PROJECTS[0].year}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                  {PROJECTS[0].title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  {PROJECTS[0].summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#F1F5F9] pt-5 text-sm leading-relaxed text-[#475569]">
                  {PROJECTS[0].highlights.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(PROJECTS[0])}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Inspect Details
                  </button>
                  <a
                    href={PROJECTS[0].repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] whitespace-nowrap shrink-0"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <AsciiGraphicsCanvas compact />
              </div>
            </article>

            {/* Project 02 */}
            <article className="grid gap-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="order-2 lg:order-1 lg:col-span-7">
                <IplArchitecturePreview />
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5">
                <p className="text-xs font-medium text-[#64748B]">
                  {PROJECTS[1].number} · {PROJECTS[1].stack.join(' · ')} · {PROJECTS[1].year}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                  {PROJECTS[1].title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  {PROJECTS[1].summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#F1F5F9] pt-5 text-sm leading-relaxed text-[#475569]">
                  {PROJECTS[1].highlights.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(PROJECTS[1])}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Inspect Details
                  </button>
                  <a
                    href={PROJECTS[1].repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] whitespace-nowrap shrink-0"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 04. Achievements & Certifications */}
        <section id="credentials" className="border-t border-[#E2E8F0] py-16 lg:py-20">
          <div>
            <p className="text-sm font-medium text-[#2563EB]">
              04. Achievements &amp; Certifications
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Verified credentials and competition milestones.
            </h2>
          </div>

          {/* Achievements Row */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6"
              >
                <div>
                  <p className="text-xs font-medium text-[#64748B] tabular-nums">
                    {item.organization} · {item.date}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Filterable Certifications List */}
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  Coursework &amp; Certifications
                </h3>
                <p className="mt-0.5 text-xs text-[#64748B] tabular-nums">
                  Showing {filteredCertifications.length} of {CERTIFICATIONS.length} verified records
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter certifications by discipline"
                className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F1F5F9] p-1"
              >
                {CERT_FILTERS.map((category) => {
                  const isActive = certFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCertFilter(category)}
                      className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                        isActive
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-[#F1F5F9]">
              {filteredCertifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-medium text-[#0F172A]">{cert.title}</p>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {cert.issuer}
                      {cert.credentialDetail ? ` · ${cert.credentialDetail}` : ''} · {cert.category}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#475569] tabular-nums whitespace-nowrap shrink-0">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05. Resume & Contact */}
        <section id="contact" className="border-t border-[#E2E8F0] py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-medium text-[#2563EB]">05. Resume &amp; Contact</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl [text-wrap:balance]">
                  Open to internships in software, data science, and AI/ML.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#475569]">
                  Download or view the full PDF resume, or reach out directly via email or the
                  inquiry form.
                </p>

                <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5">
                  <p className="text-xs font-medium text-[#64748B]">Curriculum Vitae</p>
                  <p className="mt-1 font-display text-base font-semibold text-[#0F172A]">
                    Eric_Joseph_Resume.pdf
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Single-page formatted resume · Updated 2026
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Preview Resume
                    </button>
                    <a
                      href={RESUME_PDF_PATH}
                      download="Eric_Joseph_Resume.pdf"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] whitespace-nowrap shrink-0"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download PDF
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <p className="text-xs font-medium text-[#64748B]">Direct Email</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-sm font-medium text-[#0F172A] hover:text-[#2563EB]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
              >
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-[#64748B]">
                  Compose an inquiry below to open a pre-addressed email to Eric Joseph.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#334155]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Jane Doe"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#334155]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-[#334155]"
                  >
                    Subject
                  </label>
                  <select
                    id="contact-topic"
                    value={messageTopic}
                    onChange={(e) => setMessageTopic(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  >
                    <option value="Internship Opportunity">Internship Opportunity</option>
                    <option value="Software Development Project">
                      Software Development Project
                    </option>
                    <option value="Data Science & AI/ML Collaboration">
                      Data Science &amp; AI/ML Collaboration
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#334155]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Share role details, team context, or project scope..."
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white p-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                {formNotice && (
                  <p role="status" className="mt-3 text-xs font-medium text-[#2563EB]">
                    {formNotice}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#64748B]">
                    Opens your mail client with {PROFILE.email}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Send className="h-4 w-4" />
                    Prepare Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-5 py-8 text-xs text-[#64748B] sm:flex-row sm:items-center sm:px-8">
          <p>© 2026 Eric Joseph · Bengaluru, Karnataka, India</p>
          <div className="flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="font-medium text-[#0F172A] underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#2563EB] cursor-pointer"
            >
              Resume PDF
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
