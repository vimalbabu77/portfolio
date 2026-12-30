import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const WebAiEngineering = () => {
    const coreHighlights = [
        {
            title: '20+ Production Website Builder Templates',
            desc: 'Designed and delivered 20+ responsive, AI-ready templates for one.com’s core Website Builder team, turning Figma specs into clean, reusable production layouts.'
        },
        {
            title: 'Bilingual (LTR/RTL) Full-Stack Portals',
            desc: 'Built end-to-end bilingual platforms including sikologia.ae (React, Vite, Tailwind, Node.js, Express, MySQL) and crisonel.com with RTL/LTR parity and clinical/PDF workflows.'
        },
        {
            title: 'Data-Driven UX & Growth Optimization',
            desc: 'Analyzed Mixpanel adoption funnels, aligned template imagery and copy with SEO/GMB keyword strategies, and improved conversion paths across web properties.'
        },
        {
            title: 'Exhibition, Flyer & Campaign Creatives',
            desc: 'Produced press-ready brochures, event graphics, email templates, social media assets, and product animations for corporate and exhibition campaigns.'
        }
    ];

    const targetRoles = [
        {
            title: 'Full-Stack AI Engineer / AI Web Developer',
            stack: ['React', 'Next.js', 'Node.js', 'MySQL', 'LLM / API Workflows'],
            desc: 'Building full-stack web applications and AI-augmented workflows—from prompt architecture and Gemini API integrations to clean REST APIs and database-backed portals.'
        },
        {
            title: 'Front-End Developer / UI Engineer',
            stack: ['Design Systems', 'Tailwind CSS', 'Responsive UI', 'LTR / RTL Localization'],
            desc: 'Translating Figma design systems into accessible, pixel-accurate, responsive React interfaces with consistent component architecture and bilingual support.'
        },
        {
            title: 'UI/UX & Website Designer',
            stack: ['Figma Prototyping', 'SEO & Conversion', 'WordPress', 'Website Builders'],
            desc: 'Crafting wireframes, interactive prototypes, and high-converting landing pages backed by usability testing, clean visual hierarchy, and brand consistency.'
        }
    ];

    return (
        <div className="bg-white text-[#111] min-h-screen">
            <Header />
            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <header className="mb-16">
                    <div className="flex flex-wrap items-center gap-4 mb-6 text-sm font-medium text-gray-400">
                        <Link to="/" className="hover:text-black transition-colors">← Back to Home</Link>
                        <span>/</span>
                        <Link to="/it-operations-support" className="hover:text-black transition-colors">Switch to IT Operations Track →</Link>
                    </div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Career Track 01</p>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase">
                        Web, UI/UX &amp; <span className="text-gray-400 font-light">AI Engineering</span>
                    </h1>
                    <p className="text-sm text-gray-500 max-w-3xl leading-relaxed">
                        Combining 9+ years of web design, Figma-to-production UI engineering, and full-stack AI-assisted development across the UAE and India.
                    </p>
                </header>

                {/* Core Track Work */}
                <section className="mb-16">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-6">Core Track Work</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {coreHighlights.map((item, idx) => (
                            <div key={idx} className="bento-card p-8 border border-gray-100 rounded-2xl">
                                <h2 className="text-lg font-bold text-black mb-2">{item.title}</h2>
                                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Upcoming / Target Roles */}
                <section className="mb-16">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-6">Upcoming / Target Roles</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {targetRoles.map((role, idx) => (
                            <div key={idx} className="bento-card p-8 border border-gray-100 rounded-2xl flex flex-col justify-between">
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-semibold uppercase tracking-wider text-gray-500 mb-4">
                                        Target Role 0{idx + 1}
                                    </span>
                                    <h2 className="text-xl font-bold text-black mb-3 leading-snug">{role.title}</h2>
                                    <p className="text-sm text-gray-500 leading-relaxed mb-6">{role.desc}</p>
                                </div>
                                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-50">
                                    {role.stack.map((tech, tIdx) => (
                                        <span key={tIdx} className="px-2.5 py-1 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-medium text-gray-600">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Role Fit & Readiness */}
                <section className="bento-card p-8 border border-gray-100 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Role Fit &amp; Readiness</p>
                        <h2 className="text-2xl font-bold text-black mb-2">Ready for Immediate Impact in the UAE</h2>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
                            UAE-based in Sharjah · Immediate joiner · Open to Dubai, Abu Dhabi, and Al Ain relocation · Master of Computer Applications (MCA) · ITIL® Foundation v5 certified · 9+ years experience.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3 shrink-0">
                        <Link to="/portfolio" className="px-6 py-2.5 bg-black text-white text-sm font-bold rounded-full hover:bg-gray-800 transition-colors">
                            View Web Projects
                        </Link>
                        <Link to="/contact" className="px-6 py-2.5 border border-[#111] text-[#111] text-sm font-bold rounded-full hover:bg-gray-100 transition-colors">
                            Contact Me
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default WebAiEngineering;
