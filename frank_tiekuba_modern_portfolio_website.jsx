import { useEffect, useState } from 'react';

export default function FrankTiekubaPortfolio() {
  const contact = {
    email: 'stigiwayo@gmail.com',
    phone: '+233 53 582 0190',
    linkedin: 'https://www.linkedin.com/in/Frank-Tiekuba',
    github: 'https://github.com/FRANKWAYO',
  };

  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Networking Lab Report', course: 'Data Communications', due: '2026-07-22', priority: 'High', completed: false },
    { id: 2, title: 'Database Assignment', course: 'Database Systems', due: '2026-07-24', priority: 'Medium', completed: false },
    { id: 3, title: 'System Analysis Presentation', course: 'Software Engineering', due: '2026-07-26', priority: 'High', completed: false },
    { id: 4, title: 'Research Summary', course: 'Computer Security', due: '2026-07-28', priority: 'Low', completed: false },
  ]);
  const [weatherSummary, setWeatherSummary] = useState({
    icon: '⛅',
    title: 'Checking weather for ATU…',
    detail: 'Preparing a smart reminder for your study day.',
  });
  const [weatherLoading, setWeatherLoading] = useState(true);

  const getDaysRemaining = (dateString) => {
    const today = new Date();
    const target = new Date(dateString);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  };

  const pendingAssignments = assignments.filter((assignment) => !assignment.completed);
  const dueSoonCount = pendingAssignments.filter((assignment) => getDaysRemaining(assignment.due) <= 2).length;
  const nextAssignment = [...pendingAssignments].sort((a, b) => getDaysRemaining(a.due) - getDaysRemaining(b.due))[0];

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=5.6037&longitude=-0.1870&current=temperature_2m,weather_code&timezone=auto');
        const data = await response.json();
        const code = data?.current?.weather_code;
        const temperature = data?.current?.temperature_2m;

        if (code === undefined || code === null) {
          throw new Error('Weather unavailable');
        }

        const weatherMap = {
          clear: { icon: '☀️', title: 'Bright ATU campus day', detail: `It is ${temperature}°C outside. This is a great time to clear your workload.` },
          cloudy: { icon: '☁️', title: 'Cloudy skies over ATU', detail: 'A calm day for focused study. Keep your plans flexible if the weather shifts.' },
          rainy: { icon: '🌦️', title: 'Rain alert for ATU', detail: 'Rain is expected. Keep your charger ready and lean into indoor assignments.' },
          stormy: { icon: '⛈️', title: 'Stormy weather alert', detail: 'Severe weather is nearby. Prioritize indoor tasks and protect your devices.' },
        };

        const weatherType = code >= 95 ? 'stormy' : code >= 80 ? 'rainy' : code >= 45 ? 'cloudy' : 'clear';
        setWeatherSummary(weatherMap[weatherType]);
      } catch (error) {
        setWeatherSummary({
          icon: '🌦️',
          title: 'Weather reminder ready',
          detail: 'The tracker will still help you stay on top of your assignments.',
        });
      } finally {
        setWeatherLoading(false);
      }
    };

    fetchWeather();
  }, []);

  const toggleAssignment = (id) => {
    setAssignments((previousAssignments) =>
      previousAssignments.map((assignment) =>
        assignment.id === id ? { ...assignment, completed: !assignment.completed } : assignment
      )
    );
  };

  const skills = {
    infrastructure: [
      'Ubuntu Linux',
      'Windows Server',
      'Docker',
      'Docker Compose',
      'Hyper-V',
      'Tailscale VPN',
    ],
    enterprise: ['ERPNext', 'DocuSeal', 'Grafana', 'Cacti'],
    programming: ['Python', 'PHP', 'JavaScript', 'HTML', 'CSS'],
    databases: ['MySQL', 'PostgreSQL', 'Oracle APEX'],
  };

  const projects = [
    {
      title: 'ATU Smart Assignment Tracker',
      description:
        'A project topic focused on building an intelligent assignment tracking system for Accra Technical University students, with reminders and weather-informed study planning.',
    },
    {
      title: 'ERPNext Enterprise Deployment',
      description:
        'Full-cycle deployment and configuration of ERPNext for enterprise workflow automation, financial setup, and system administration using Docker and Linux infrastructure.',
    },
    {
      title: 'Server Room Access Control System',
      description:
        'Designed and implemented a secure access control system to improve physical and digital security protocols within enterprise environments.',
    },
    {
      title: 'Grafana + Cacti Monitoring Dashboard',
      description:
        'Integrated network switch monitoring and real-time visualization dashboards using Grafana and Cacti for infrastructure performance analytics.',
    },
    {
      title: 'Secure Telemedicine Platform in ATU',
      description:
        'Developed the Secare telemedicine platform for Accra Technical University, enabling remote healthcare consultations, appointment management, and digital patient support.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-red-600 selection:text-white">
      <header className="border-b border-white/10 bg-slate-950/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-20">
          <a href="#hero" className="text-xl font-bold tracking-[0.16em] uppercase text-white">
            Frank Tiekuba
          </a>

          <nav className="flex flex-wrap items-center gap-3 text-sm md:text-base">
            <a href="#about" className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-gray-200 transition hover:border-red-500/40 hover:bg-red-600/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
              About
            </a>
            <a href="#skills" className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-gray-200 transition hover:border-red-500/40 hover:bg-red-600/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
              Skills
            </a>
            <a href="#projects" className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-gray-200 transition hover:border-red-500/40 hover:bg-red-600/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
              Projects
            </a>
            <a href="#contact" className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-gray-200 transition hover:border-red-500/40 hover:bg-red-600/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="relative overflow-hidden px-6 py-24 lg:px-20">
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/25 via-slate-950 to-blue-950/30"></div>
          <div className="absolute -left-16 top-16 h-72 w-72 rounded-full bg-red-500/10 blur-3xl"></div>
          <div className="absolute right-8 bottom-24 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl"></div>

          <div className="relative z-10 max-w-7xl mx-auto grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <p className="text-red-500 uppercase tracking-[0.3em] mb-4 text-sm md:text-base">
                IT Officer • Systems Administrator • DevOps Engineer
              </p>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                Frank <span className="text-red-500">Tiekuba</span>
              </h1>

              <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mb-8">
                Building secure enterprise systems, Linux infrastructure, automation workflows, and digital transformation platforms for modern organizations.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-full font-semibold shadow-[0_20px_80px_-40px_rgba(248,113,113,0.9)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                >
                  Email Me
                </a>

                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center border border-white/20 bg-white/5 hover:border-red-500/50 hover:bg-red-600/10 transition px-8 py-4 rounded-full font-semibold"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-sm rounded-[2.5rem] bg-gradient-to-br from-slate-900/90 via-slate-950/80 to-slate-900/90 border border-white/10 backdrop-blur-xl p-8 md:p-10 shadow-[0_40px_120px_-60px_rgba(15,23,42,0.9)] transition-all duration-300 hover:-translate-y-1">
                <div className="text-center">
                  <div className="inline-flex h-32 w-32 items-center justify-center rounded-full bg-red-500/10 text-6xl font-bold text-red-500 mb-6 shadow-inner">
                    FT
                  </div>
                  <h2 className="text-3xl font-bold mb-3">Infrastructure Specialist</h2>
                  <p className="text-gray-400 leading-8">
                    Delivering resilient IT operations, enterprise automation, and secure hybrid infrastructure for mission-critical environments.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4 text-left">
                  <div className="rounded-3xl bg-white/5 p-6 shadow-sm border border-white/10 transition hover:bg-white/10">
                    <p className="text-4xl font-bold text-red-500">15+</p>
                    <p className="text-gray-300 mt-2">Deployments</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-6 shadow-sm border border-white/10 transition hover:bg-white/10">
                    <p className="text-4xl font-bold text-red-500">8+</p>
                    <p className="text-gray-300 mt-2">Enterprise Tools</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-6 shadow-sm border border-white/10 transition hover:bg-white/10">
                    <p className="text-4xl font-bold text-red-500">24/7</p>
                    <p className="text-gray-300 mt-2">Support Coverage</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-6 shadow-sm border border-white/10 transition hover:bg-white/10">
                    <p className="text-4xl font-bold text-red-500">100%</p>
                    <p className="text-gray-300 mt-2">Security Focus</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="px-6 py-20 lg:px-20 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-8">About Me</h2>
            <p className="text-gray-300 text-lg leading-9">
              I am a detail-oriented IT Officer and Systems Administrator with hands-on experience in Linux systems, Docker infrastructure, ERPNext deployment, enterprise automation, and secure networking. Currently serving at the State Interests and Governance Authority (SIGA), I specialize in digital transformation, infrastructure monitoring, virtualization, and enterprise-grade deployments.
            </p>
          </div>
        </section>

        <section id="skills" className="px-6 py-20 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-14">Technical Skills</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <SkillCard title="Infrastructure" items={skills.infrastructure} />
              <SkillCard title="Enterprise Systems" items={skills.enterprise} />
              <SkillCard title="Programming" items={skills.programming} />
              <SkillCard title="Databases & Tools" items={skills.databases} />
            </div>
          </div>
        </section>

        <section id="projects" className="px-6 py-20 lg:px-20 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-14">Featured Projects</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 transition shadow-2xl hover:-translate-y-1 hover:border-red-500/50 hover:bg-white/5"
                >
                  <h3 className="text-2xl font-bold mb-4 text-red-500">{project.title}</h3>
                  <p className="text-gray-300 leading-8">{project.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-14">Experience</h2>
            <div className="bg-white/[0.03] border border-white/10 rounded-[2rem] p-10 shadow-2xl backdrop-blur-xl">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-red-500">IT Support / Systems Administrator</h3>
                  <p className="text-gray-400 mt-2">State Interests and Governance Authority (SIGA)</p>
                </div>
                <div className="text-gray-400">2025 – Present</div>
              </div>
              <ul className="space-y-4 text-gray-300 leading-8">
                <li>• Delivered enterprise-level IT support and infrastructure administration.</li>
                <li>• Deployed ERPNext and DocuSeal systems using Docker-based infrastructure.</li>
                <li>• Integrated Grafana and Cacti for network monitoring and analytics.</li>
                <li>• Managed virtualization environments and secure remote access systems.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-20 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-14">Education</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-red-500 mb-3">BTech Computer Science</h3>
                <p className="text-gray-300">Accra Technical University</p>
              </div>
              <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-red-500 mb-3">HND Computer Science</h3>
                <p className="text-gray-300">Accra Technical University</p>
                <p className="text-gray-400 mt-3"></p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 py-24 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-8">Let’s Build Something Great</h2>
            <p className="text-gray-300 text-lg leading-8 mb-10">
              Available for IT infrastructure projects, ERPNext deployments, Linux server administration, and enterprise digital transformation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 transition px-10 py-5 rounded-full font-semibold shadow-[0_30px_80px_-50px_rgba(248,113,113,0.9)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
              >
                Email Me
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center border border-white/20 bg-white/5 hover:border-red-500/50 hover:bg-red-600/10 transition px-10 py-5 rounded-full font-semibold"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SkillCard({ title, items }) {
  return (
    <div className="bg-white/[0.04] border border-white/10 rounded-[2rem] p-8 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.9)] transition hover:-translate-y-1 hover:border-red-500/40 hover:bg-white/5">
      <h3 className="text-2xl font-bold mb-6 text-red-500">{title}</h3>
      <div className="flex flex-wrap gap-3">
        {items.map((item, index) => (
          <span
            key={index}
            className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm shadow-sm"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
