import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const About = () => {
    const education = [
        {
            degree: 'Master of Computer Applications (MCA)',
            school: 'University of Calicut | 2014',
            details: [
                'Graduated with First Class (CGPA: 7.2).',
                'Elected Association Secretary; led student initiatives and successfully organized the inter-college meet Prayana.'
            ]
        },
        {
            degree: 'Bachelor of Computer Applications (BCA)',
            school: 'Bharathiar University | 2011',
            details: [
                'Graduated with First Class (CGPA: 6.5).',
                'Served as Hostel Secretary for two years.'
            ]
        }
    ];

    const experienceSummary = [
        {
            company: 'group.ONE / one.com',
            role: 'Internal IT Administrator & Web Developer',
            period: 'Sep 2023 – Dec 2026 | Dubai, UAE',
            summary: 'Built 20+ Website Builder templates (Figma, Mixpanel, LTR/RTL) and served as primary SPOC (~70 users) across ServiceNow/Zendesk, M365, AD, and endpoints.'
        },
        {
            company: 'GlobalTT / ESOFTSAT DMCC',
            role: 'IT Support & Web Developer',
            period: 'Jan 2019 – Aug 2023 | UAE',
            summary: 'Delivered WordPress, SEO/Google Ads, and exhibition creatives (flyers, UI) alongside remote/on-site IT, AD, and GITEX/CABSAT/DIHAD/Abu Dhabi Boat Show support.'
        },
        {
            company: 'Awawdeh Auto Spare Parts',
            role: 'IT Coordinator & Web Developer',
            period: 'Apr 2018 – Jan 2019 | Sharjah, UAE',
            summary: 'Built and maintained the e-commerce site, SEO, and campaign creatives while supporting local IT, ERP backups, security hardware, and LAN/Wi-Fi.'
        },
        {
            company: 'Bharathi Information Technologies Pvt. Ltd.',
            role: 'UI Developer',
            period: 'Oct 2016 – Dec 2017 | Kochi, India',
            summary: 'Engineered responsive sites, WordPress builds, and admin UIs (HTML/CSS/Sass/JS/Bootstrap, cPanel) with deployment and Adobe asset support.'
        },
        {
            company: 'Nehru Group / PK DAS Institute of Medical Science',
            role: 'System Analyst (Software & Hardware)',
            period: 'Aug 2015 – Oct 2016 | Palakkad, India',
            summary: 'Managed institutional web/UI updates alongside HMS, patient portals, Windows Server, backups, CCTV/phone support, and staff training.'
        }
    ];

    return (
        <div className="bg-white text-[#111] min-h-screen">
            <Header />
            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <header className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 uppercase">
                        About <span className="text-gray-400 font-light">Me</span>
                    </h1>
                    <p className="text-sm text-gray-500 max-w-2xl">
                        A quick look at who I am, my background, and what keeps me inspired outside of work.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
                    {/* Profile Image */}
                    <div className="md:col-span-2 bento-card border border-gray-100 rounded-2xl overflow-hidden group relative min-h-[320px]">
                        <img
                            src={`${import.meta.env.BASE_URL}images/profile-vimal.png`}
                            alt="Vimal Babu Kalappattil"
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                    </div>

                    {/* Intro Copy */}
                    <div className="md:col-span-4 bento-card p-8 border border-gray-100 rounded-2xl flex flex-col justify-between">
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Introduction</p>
                            <h2 className="text-2xl md:text-3xl font-bold text-[#111] mb-6">
                                Hi, I&apos;m Vimal Babu Kalappattil.
                            </h2>
                            <div className="space-y-4 text-sm text-gray-500 leading-relaxed">
                                <p>
                                    I am a Web Designer, UI/UX Specialist, and Full-Stack Web Developer based in Dubai, UAE. I enjoy turning complex ideas into clean, easy-to-use websites and digital products.
                                </p>
                                <p>
                                    Over the past several years, I have worked across design, frontend development, AI-assisted website building, and IT systems. I care about clear visual hierarchy, responsive layouts, and reliable user experiences.
                                </p>
                                <p>
                                    Whether I am designing a new interface in Figma or shipping production code, I like keeping things simple, practical, and thoughtful.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-4 mt-8">
                            <Link to="/portfolio" className="inline-flex items-center px-6 py-2 bg-black text-white text-sm font-bold rounded-full hover:bg-gray-800 transition-colors">
                                View Portfolio
                            </Link>
                            <Link to="/contact" className="inline-flex items-center px-6 py-2 border border-[#111] text-[#111] text-sm font-bold rounded-full hover:bg-gray-100 transition-colors">
                                Get in Touch
                            </Link>
                        </div>
                    </div>

                    {/* Education */}
                    <div className="md:col-span-3 bento-card p-8 border border-gray-100 rounded-2xl">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-4">Education</p>
                        <h2 className="text-xl font-bold text-black mb-6">Academic Background</h2>
                        <div className="relative border-l border-gray-100 ml-2 space-y-6">
                            {education.map((edu, idx) => (
                                <div key={idx} className="relative pl-6">
                                    <span className={`absolute -left-[5px] top-1.5 h-2 w-2 rounded-full ${idx === 0 ? 'bg-black' : 'bg-gray-300'}`}></span>
                                    <h3 className="text-base font-bold text-black leading-tight">{edu.degree}</h3>
                                    <p className="text-xs text-gray-400 font-medium mt-1 mb-2">{edu.school}</p>
                                    <ul className="text-sm text-gray-500 space-y-1.5 leading-relaxed">
                                        {edu.details.map((item, i) => (
                                            <li key={i} className="flex items-start">
                                                <span className="mr-2 text-black">•</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Experience Summary */}
                    <div className="md:col-span-3 bento-card p-8 border border-gray-100 rounded-2xl flex flex-col justify-between">
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-4">Career</p>
                            <h2 className="text-xl font-bold text-black mb-6">Experience Background</h2>
                            <div className="space-y-4">
                                {experienceSummary.map((exp, idx) => (
                                    <div key={idx} className="pb-4 border-b border-gray-50 last:border-b-0 last:pb-0">
                                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                                            <h3 className="text-sm font-bold text-black">{exp.company}</h3>
                                            <span className="text-[11px] text-gray-400 font-medium">{exp.period}</span>
                                        </div>
                                        <p className="text-xs font-medium text-gray-600 mb-1">{exp.role}</p>
                                        <p className="text-xs text-gray-500 leading-relaxed">{exp.summary}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <Link to="/experience" className="inline-block mt-6 text-sm font-bold text-[#111] hover:border-b hover:border-[#111] pb-1 transition-all self-start">
                            Full Experience Details <span>→</span>
                        </Link>
                    </div>

                    {/* Masters Leadership & Prayana */}
                    <div className="md:col-span-6 bento-card p-8 border border-gray-100 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                        <div className="md:col-span-2">
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Campus Leadership</p>
                            <h2 className="text-2xl font-bold text-black mb-4">Association Secretary &amp; Prayana</h2>
                            <p className="text-sm text-gray-500 leading-relaxed mb-4">
                                During my Master of Computer Applications (MCA) at the NCERC,University of Calicut, I was elected as the <span className="text-black font-medium">Association Secretary</span>. It was a great opportunity to represent my department, coordinate student teams, and manage campus activities.
                            </p>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                One of my proudest achievements during this time was successfully organizing <span className="text-black font-medium">Prayana</span>, our inter-college meet. From planning schedules and coordinating with participating colleges to managing volunteers and event execution on the ground, leading Prayana taught me teamwork, calm problem-solving, and leadership under pressure.
                            </p>
                        </div>
                        <div className="aspect-video md:aspect-[4/3] rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                            <img
                                src={`${import.meta.env.BASE_URL}images/about-prayana.jpg`}
                                alt="Prayana Inter-College Meet (Placeholder)"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Hobbies */}
                    <div className="md:col-span-6 bento-card p-8 border border-gray-100 rounded-2xl">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Outside Work</p>
                        <h2 className="text-2xl font-bold text-black mb-6">Hobbies &amp; Interests</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="rounded-xl border border-gray-100 overflow-hidden bg-white">
                                <div className="aspect-video bg-gray-50 overflow-hidden">
                                    <img
                                        src={`${import.meta.env.BASE_URL}images/about-driving.jpg`}
                                        alt="Driving on an open highway (Placeholder)"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-bold text-black mb-2">Driving</h3>
                                    <p className="text-sm text-gray-500 leading-relaxed">
                                        I love hitting the open road. Long drives help me clear my head, enjoy good music, and take in new routes at my own pace.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-xl border border-gray-100 overflow-hidden bg-white">
                                <div className="aspect-video bg-gray-50 overflow-hidden">
                                    <img
                                        src={`${import.meta.env.BASE_URL}images/about-travel.jpg`}
                                        alt="Scenic coastal travel destination (Placeholder)"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-bold text-black mb-2">Travelling</h3>
                                    <p className="text-sm text-gray-500 leading-relaxed">
                                        Travelling lets me explore new places, meet different people, and experience fresh cultures and landscapes that inspire my creativity.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default About;
