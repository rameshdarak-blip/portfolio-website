export default function Home() {
  const skills = [
    { name: "Project Management", color: "bg-sky-100 text-sky-800 border-sky-200" },
    { name: "Programme Delivery", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
    { name: "IT Outsourcing", color: "bg-violet-100 text-violet-800 border-violet-200" },
    { name: "Transformation", color: "bg-emerald-100 text-emerald-800 border-emerald-200" },
    { name: "Client Relationship Management", color: "bg-amber-100 text-amber-800 border-amber-200" },
    { name: "Account Management", color: "bg-rose-100 text-rose-800 border-rose-200" },
    { name: "Delivery Management", color: "bg-cyan-100 text-cyan-800 border-cyan-200" },
    { name: "Big Data Hadoop", color: "bg-teal-100 text-teal-800 border-teal-200" },
    { name: "J2EE", color: "bg-blue-100 text-blue-800 border-blue-200" },
    { name: "Test Management", color: "bg-purple-100 text-purple-800 border-purple-200" },
    { name: "Business Analysis", color: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200" },
    { name: "UAT Coordination", color: "bg-orange-100 text-orange-800 border-orange-200" },
  ];

  const featuredWork = [
    {
      title: "Communication Surveillance Platform",
      client: "Deutsche Bank",
      period: "Jul 2016 – Present",
      accent: "from-sky-500 to-indigo-600",
      badge: "bg-sky-100 text-sky-800",
      summary:
        "Delivered three projects as part of the implementation of a new communication surveillance platform on Big Data Hadoop.",
    },
    {
      title: "IT Landscape & Support Definition",
      client: "Lehman Brothers (in Administration)",
      period: "Jan 2009 – Jun 2010",
      accent: "from-violet-500 to-purple-600",
      badge: "bg-violet-100 text-violet-800",
      summary:
        "Analysed the IT landscape and defined IT support for fixed income, risk, and finance applications.",
    },
    {
      title: "J2EE Solution with Chordiant Decision",
      client: "Lloyds Banking Group",
      period: "Jul 2008 – Dec 2008",
      accent: "from-emerald-500 to-teal-600",
      badge: "bg-emerald-100 text-emerald-800",
      summary:
        "Delivered a J2EE-based solution under aggressive timelines using Chordiant Decision.",
    },
    {
      title: "End-to-End Offshore Re-engineering Program",
      client: "ING CHILE",
      period: "Feb 2005 – Jun 2008",
      accent: "from-amber-500 to-orange-600",
      badge: "bg-amber-100 text-amber-800",
      summary:
        "Overall responsible for end-to-end delivery of a large re-engineering program from offshore.",
    },
    {
      title: "Clearing & Settlements Subsystems",
      client: "Morgan Stanley",
      period: "Nov 2002 – Jan 2005",
      accent: "from-rose-500 to-pink-600",
      badge: "bg-rose-100 text-rose-800",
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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50/70 via-slate-50 to-sky-50/70">
      {/* Navigation */}
      <nav className="sticky top-0 z-20 bg-white/85 backdrop-blur-md border-b border-indigo-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-5 h-14 flex items-center justify-between">
          <a
            href="#"
            className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-sky-600 tracking-tight text-lg"
          >
            Ramesh Darak
          </a>
          <div className="flex items-center gap-5 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-indigo-600 transition-colors">
              About
            </a>
            <a href="#experience" className="hover:text-indigo-600 transition-colors">
              Experience
            </a>
            <a href="#skills" className="hover:text-indigo-600 transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-indigo-600 transition-colors hidden sm:inline">
              Projects
            </a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* 1. Intro Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-violet-800 to-sky-700 text-white">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-sky-400/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-fuchsia-400/20 blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-5 py-16 sm:py-24">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-sky-200 text-xs font-semibold tracking-wider uppercase mb-4 backdrop-blur-sm">
            London, England, United Kingdom
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
            Ramesh Darak
          </h1>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl leading-relaxed">
            Program Manager at <span className="text-white font-semibold">Deutsche Bank</span> · 28+
            years in IT, Programme Delivery &amp; Financial Services
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/ramesh-darak-4533791"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 hover:from-sky-300 hover:to-cyan-300 text-slate-950 font-semibold text-sm shadow-lg shadow-sky-900/30 transition-all"
            >
              LinkedIn Profile
            </a>
            <a
              href="https://github.com/rameshdarak-blip"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-all"
            >
              GitHub
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-5 py-2.5 rounded-xl border border-white/30 hover:bg-white/15 text-white font-semibold text-sm transition-all"
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-10 space-y-8 flex-1 w-full">
        {/* 2. About Me */}
        <section
          id="about"
          className="bg-white rounded-2xl border border-indigo-100 p-6 sm:p-8 shadow-md shadow-indigo-950/5 border-t-4 border-t-indigo-500"
        >
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            About Me
          </h2>
          <p className="text-slate-700 leading-relaxed">
            I have 28+ years of professional experience in the IT industry, covering the complete
            lifecycle from business development to programme deliveries. I have worked both as an
            individual contributor and as a team leader, with deep experience in Project
            Management, IT Outsourcing, Transformation, Client Relationship Management, and Account
            Management across global banking and financial services clients.
          </p>
        </section>

        {/* 3. Work Experience */}
        <section
          id="experience"
          className="bg-white rounded-2xl border border-sky-100 p-6 sm:p-8 shadow-md shadow-sky-950/5 border-t-4 border-t-sky-500"
        >
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            Work Experience
          </h2>

          {/* Deutsche Bank */}
          <div className="mb-8 rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50/60 p-5 border border-sky-100">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h3 className="text-lg font-bold text-slate-900">Deutsche Bank</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                Jul 2016 – Present · 10 yrs 6 mos
              </span>
            </div>
            <div className="pl-4 border-l-2 border-sky-500">
              <p className="font-semibold text-slate-900">Program Manager (Contract)</p>
              <p className="text-sm text-slate-500 mb-1.5">London Area, United Kingdom</p>
              <p className="text-slate-700 text-sm leading-relaxed">
                Delivered three projects as part of the implementation of a new communication
                surveillance platform on Big Data Hadoop.
              </p>
            </div>
          </div>

          {/* Tata Consultancy Services */}
          <div className="pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h3 className="text-lg font-bold text-slate-900">Tata Consultancy Services</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-semibold">
                20 yrs 1 mo
              </span>
            </div>
            <div className="pl-4 border-l-2 border-indigo-200 space-y-5">
              {tcsRoles.map((item) => (
                <div key={`${item.role}-${item.period}`} className="relative">
                  <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-400 ring-4 ring-white" />
                  <p className="font-semibold text-slate-900">{item.role}</p>
                  <p className="text-xs sm:text-sm text-indigo-700/80 font-medium mb-1">
                    {item.period} · {item.location}
                  </p>
                  <p className="text-slate-700 text-sm leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Skills */}
        <section
          id="skills"
          className="bg-white rounded-2xl border border-violet-100 p-6 sm:p-8 shadow-md shadow-violet-950/5 border-t-4 border-t-violet-500"
        >
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
            Skills
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border ${skill.color}`}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>

        {/* 5. Projects or Featured Work */}
        <section
          id="projects"
          className="bg-white rounded-2xl border border-emerald-100 p-6 sm:p-8 shadow-md shadow-emerald-950/5 border-t-4 border-t-emerald-500"
        >
          <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            Featured Work &amp; Programmes
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {featuredWork.map((project) => (
              <div
                key={project.title}
                className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`h-1.5 bg-gradient-to-r ${project.accent}`} />
                <div className="p-4">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2 ${project.badge}`}
                  >
                    {project.client} · {project.period}
                  </span>
                  <h3 className="font-bold text-slate-900 mb-1.5">{project.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{project.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Contact Section */}
        <section
          id="contact"
          className="rounded-2xl bg-gradient-to-r from-indigo-700 via-violet-700 to-sky-700 p-6 sm:p-8 text-white shadow-lg"
        >
          <h2 className="text-xl font-bold mb-2">Let&apos;s Connect</h2>
          <p className="text-indigo-100 mb-6">
            Based in London, United Kingdom. You can connect with me on LinkedIn or view my GitHub
            profile using the links below.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/ramesh-darak-4533791"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-white text-indigo-900 hover:bg-indigo-50 font-semibold text-sm shadow transition-colors"
            >
              Connect on LinkedIn
            </a>
            <a
              href="https://github.com/rameshdarak-blip"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-colors"
            >
              View GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-indigo-100 bg-white py-6 text-center text-sm text-slate-500">
        <div className="max-w-4xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Ramesh Darak · London, UK</span>
          <div className="flex gap-4 font-medium">
            <a
              href="https://www.linkedin.com/in/ramesh-darak-4533791"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/rameshdarak-blip"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
