export default function Home() {
  const skills = [
    "Project Management",
    "Programme Delivery",
    "IT Outsourcing",
    "Transformation",
    "Client Relationship Management",
    "Account Management",
    "Delivery Management",
    "Big Data Hadoop",
    "J2EE",
    "Test Management",
    "Business Analysis",
    "UAT Coordination",
  ];

  const featuredWork = [
    {
      number: "01",
      title: "Communication Surveillance Platform",
      client: "Deutsche Bank",
      period: "Jul 2016 – Present",
      summary:
        "Delivered three projects as part of the implementation of a new communication surveillance platform on Big Data Hadoop.",
    },
    {
      number: "02",
      title: "IT Landscape & Support Definition",
      client: "Lehman Brothers (in Administration)",
      period: "Jan 2009 – Jun 2010",
      summary:
        "Analysed the IT landscape and defined IT support for fixed income, risk, and finance applications.",
    },
    {
      number: "03",
      title: "J2EE Solution with Chordiant Decision",
      client: "Lloyds Banking Group",
      period: "Jul 2008 – Dec 2008",
      summary:
        "Delivered a J2EE-based solution under aggressive timelines using Chordiant Decision.",
    },
    {
      number: "04",
      title: "End-to-End Offshore Re-engineering Program",
      client: "ING CHILE",
      period: "Feb 2005 – Jun 2008",
      summary:
        "Overall responsible for end-to-end delivery of a large re-engineering program from offshore.",
    },
    {
      number: "05",
      title: "Clearing & Settlements Subsystems",
      client: "Morgan Stanley",
      period: "Nov 2002 – Jan 2005",
      summary:
        "Led development and maintenance of Clearing and Settlements subsystems in New York.",
    },
  ];

  const tcsRoles = [
    {
      role: "Client Relationship Management",
      period: "Mar 2011 – Jun 2016 · 5 yrs 4 mos",
      location: "London Area, United Kingdom",
      detail: "Clients: Banking and Financial Services — Business development.",
    },
    {
      role: "Delivery Head",
      period: "Jul 2010 – Feb 2011 · 8 mos",
      location: "London Area, United Kingdom",
      detail: "Clients: Banking and Financial Services — Delivery Management.",
    },
    {
      role: "Engagement Manager",
      period: "Jan 2009 – Jun 2010 · 1 yr 6 mos",
      location: "London Area, United Kingdom",
      detail:
        "Client: Lehman Brothers (in Administration) — Analysed IT landscape and defined IT support for fixed income, risk and finance applications.",
    },
    {
      role: "Technical Delivery Manager",
      period: "Jul 2008 – Dec 2008 · 6 mos",
      location: "London Area, United Kingdom",
      detail:
        "Client: Lloyds Banking Group — Delivered J2EE based solution with aggressive timelines using Chordiant Decision.",
    },
    {
      role: "Delivery Manager",
      period: "Feb 2005 – Jun 2008 · 3 yrs 5 mos",
      location: "Chennai, Tamil Nadu, India",
      detail:
        "Customer: ING CHILE — Overall responsible for end-to-end delivery of large re-engineering program from offshore.",
    },
    {
      role: "Project Leader",
      period: "Nov 2002 – Jan 2005 · 2 yrs 3 mos",
      location: "New York",
      detail:
        "Client: Morgan Stanley — Development and maintenance of Clearing and Settlements subsystems.",
    },
    {
      role: "Project Assurance Lead",
      period: "Dec 2001 – Oct 2002 · 11 mos",
      location: "Chennai, Tamil Nadu, India",
      detail:
        "Client: Reserve Bank Of India — Formulated test concept, strategy, methodology and process for Test Management.",
    },
    {
      role: "Test Coordinator",
      period: "Feb 2001 – Nov 2001 · 10 mos",
      location: "Zurich, Switzerland",
      detail: "Client: Axion 4 GSTP — Coordinated UAT for user community.",
    },
    {
      role: "Business Analyst",
      period: "Feb 2000 – Jan 2001 · 1 yr",
      location: "Zurich, Switzerland",
      detail:
        "Client: Axion 4 GSTP — Responsible for requirements gathering for settlement subsystem.",
    },
    {
      role: "Team Leader",
      period: "Feb 1999 – Jan 2000 · 1 yr",
      location: "Chennai, Tamil Nadu, India",
      detail:
        "Client: Swiss Financial Services AG — Responsible for delivery of SIS - CREST link for SIS.",
    },
    {
      role: "Developer",
      period: "Jun 1996 – Jan 1999 · 2 yrs 8 mos",
      location: "Zurich, Switzerland",
      detail:
        "Client: Swiss Financial Services AG — Analysis, design, coding and testing for INSE FEES module.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7f8] text-[#0f1f2b]">
      {/* Navigation */}
      <nav className="sticky top-0 z-20 bg-[#0f1f2b]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            className="font-serif text-lg font-medium tracking-tight text-white"
          >
            Ramesh Darak
          </a>
          <div className="flex items-center gap-5 sm:gap-7 text-[13px] font-medium text-slate-300">
            <a href="#about" className="hover:text-teal-300 transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-teal-300 transition-colors hidden sm:inline">
              Projects
            </a>
            <a href="#experience" className="hover:text-teal-300 transition-colors">
              Experience
            </a>
            <a href="#contact" className="hover:text-teal-300 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* 1. Split Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#0f1f2b] via-[#10303b] to-[#115e59] text-white">
        <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full bg-teal-400/15 blur-3xl pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-teal-300 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-300" />
              London, England, United Kingdom
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-white leading-[1.08] mb-4">
              Ramesh Darak
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-xl mb-8">
              Program Manager at{" "}
              <span className="text-white font-semibold">Deutsche Bank</span> · 28+
              years in IT, Programme Delivery &amp; Financial Services
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.linkedin.com/in/ramesh-darak-4533791"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-teal-400 hover:bg-teal-300 text-[#0f1f2b] font-semibold text-sm transition-colors duration-200"
              >
                LinkedIn Profile
              </a>
              <a
                href="https://github.com/rameshdarak-blip"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-sm transition-colors duration-200"
              >
                GitHub
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-3 py-2.5 text-slate-300 hover:text-white font-medium text-sm transition-colors duration-200"
              >
                Contact <span aria-hidden="true" className="ml-1.5">→</span>
              </a>
            </div>
          </div>

          {/* At a Glance Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 sm:p-7 grid grid-cols-2 gap-6">
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-medium text-white tabular-nums">
                  28+
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Years in the IT industry
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-medium text-teal-300 tabular-nums">
                  10+
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Years at Deutsche Bank
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-medium text-white tabular-nums">
                  20+
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Years at TCS (11 roles)
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-medium text-teal-300 tabular-nums">
                  4
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Countries (UK, CH, US, IN)
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-14 sm:py-20 space-y-16 flex-1 w-full">
        {/* 2 & 3. About Me + Skills Side-by-Side */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-7 sm:p-8 shadow-sm">
            <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#0f766e] mb-4">
              About Me
            </h2>
            <p className="text-[16px] sm:text-[17px] text-slate-700 leading-[1.75]">
              I have 28+ years of professional experience in the IT industry, covering the complete
              lifecycle from business development to programme deliveries. I have worked both as an
              individual contributor and as a team leader, with deep experience in Project
              Management, IT Outsourcing, Transformation, Client Relationship Management, and Account
              Management across global banking and financial services clients.
            </p>
          </div>

          <div
            id="skills"
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-7 sm:p-8 shadow-sm"
          >
            <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#0f766e] mb-4">
              Core Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg bg-[#f0fdfa] text-[#115e59] text-xs sm:text-[13px] font-medium border border-[#99f6e4]/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Featured Work & Programmes (3-Column Grid) */}
        <section id="projects">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#0f766e] mb-1.5">
                Highlights
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0f1f2b]">
                Featured Work &amp; Programmes
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredWork.map((project) => (
              <article
                key={project.title}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:border-[#0f766e]/40 hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-2xl font-medium text-[#0f766e]/40 tabular-nums">
                    {project.number}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                    {project.period}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#0f766e] mb-1.5">
                  {project.client}
                </p>
                <h3 className="font-serif text-lg font-medium text-[#0f1f2b] leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Work Experience (Featured Card + 2-Column Grid) */}
        <section id="experience">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#0f766e] mb-1.5">
              Career History
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0f1f2b]">
              Work Experience
            </h2>
          </div>

          {/* Deutsche Bank Featured Card */}
          <div className="rounded-2xl bg-[#0f1f2b] text-white p-7 sm:p-8 mb-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-2xl font-medium">Deutsche Bank</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-teal-400/20 text-teal-300 text-xs font-medium">
                  Current
                </span>
              </div>
              <span className="text-sm text-slate-300 tabular-nums">
                Jul 2016 – Present · 10 yrs 6 mos
              </span>
            </div>
            <p className="font-medium text-teal-300 text-sm mb-1">
              Program Manager (Contract) · London Area, United Kingdom
            </p>
            <p className="text-slate-200 text-[15px] leading-relaxed max-w-3xl">
              Delivered three projects as part of the implementation of a new communication
              surveillance platform on Big Data Hadoop.
            </p>
          </div>

          {/* Tata Consultancy Services Grid */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#0f1f2b]">
              Tata Consultancy Services
            </h3>
            <span className="text-sm font-medium text-[#0f766e] tabular-nums">
              20 yrs 1 mo total
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tcsRoles.map((item) => (
              <div
                key={`${item.role}-${item.period}`}
                className="bg-white rounded-xl border border-slate-200/80 p-5 hover:border-[#0f766e]/35 transition-colors"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <p className="font-semibold text-[#0f1f2b] text-[15px]">
                    {item.role}
                  </p>
                  <p className="text-xs text-[#0f766e] font-medium tabular-nums">
                    {item.period}
                  </p>
                </div>
                <p className="text-xs text-slate-500 mb-2">{item.location}</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Contact Banner */}
        <section
          id="contact"
          className="rounded-2xl bg-gradient-to-r from-[#0f1f2b] to-[#115e59] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-md"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-teal-300 mb-2">
              Contact
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium mb-2">
              Let&apos;s Connect
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Based in London, United Kingdom. You can connect with me on LinkedIn or view my
              GitHub profile using the links below.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://www.linkedin.com/in/ramesh-darak-4533791"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-teal-400 hover:bg-teal-300 text-[#0f1f2b] font-semibold text-sm transition-colors"
            >
              Connect on LinkedIn
            </a>
            <a
              href="https://github.com/rameshdarak-blip"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-sm transition-colors"
            >
              View GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <span>Ramesh Darak · London, UK</span>
          <div className="flex items-center gap-6 font-medium">
            <a
              href="https://www.linkedin.com/in/ramesh-darak-4533791"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0f766e] hover:underline"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/rameshdarak-blip"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0f1f2b] hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
