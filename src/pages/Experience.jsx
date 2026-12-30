import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Experience = () => {
    const experiences = [
        {
            company: 'group.ONE (one.com)',
            role: 'Internal IT Administrator & Web Developer',
            location: 'Dubai, UAE · Hybrid',
            period: 'Sep 2023 – Present',
            logo: `${import.meta.env.BASE_URL}images/onecom_logo.jpg`,
            description: 'one.com is a global web hosting and online solutions provider founded in Denmark in 2002, the company is part of the group.one network and serves over one million customers worldwide. The Dubai office supports its worldwide operations, offering services such as domain registration, cloud hosting, website builders, professional email, and WordPress hosting for individuals and businesses.',
            responsibilityGroups: [
                {
                    title: 'Web Design, Development & AI Engineering',
                    items: [
                        'Dynamic AI Website Template Developer for one.com’s Website Builder team, delivering 20+ production templates.',
                        'Converted Figma designs into responsive, accessible UI layouts, wireframes, and prototypes with design-system consistency and bilingual (LTR/RTL) / AI-assisted support.',
                        'Analyzed Mixpanel data to optimize adoption, curated keyword-aligned media, and supported Agile sprints, unit testing, and staging validation.'
                    ]
                },
                {
                    title: 'IT Support, Helpdesk & Infrastructure',
                    items: [
                        'Primary SPOC for ~70 internal users at group.ONE / one.com, classifying, prioritizing, resolving, and escalating L1/L2 software, access, email, and hardware incidents within SLAs/SLOs.',
                        'Logged and tracked tickets in ServiceNow and Zendesk from creation to closure with diagnostic notes and verification.',
                        'Administered Microsoft 365, Active Directory accounts/permissions, LAN/Wi-Fi, and VPN/remote access under security and data-protection policies.',
                        'Staged, deployed, and maintained Windows 10/11, macOS, and Linux endpoints via Intune, SCCM, Azure Admin, and RDP.',
                        'Monitored hardware/OS efficiency and availability alerts; liaised with Copenhagen engineers on interoperability and KEDB root-cause notes.',
                        'Enforced change management, maintained CMDB/Snipe-IT assets, and documented test and maintenance procedures.'
                    ]
                }
            ]
        },
        {
            company: 'GlobalTT / ESOFTSAT DMCC',
            role: 'IT Support & Web Developer',
            location: 'UAE · On-site',
            period: 'Jan 2019 – Aug 2023',
            logo: `${import.meta.env.BASE_URL}images/GTT.png`,
            description: 'GLOBALTT is an independent satellite telecom operator providing global VSAT, satellite internet, telephony, IoT, and secure connectivity solutions. The company delivers reliable GEO and LEO satellite communications, supporting enterprises, governments, NGOs, and critical operations worldwide. Esoftsat is the IT operations and support division of GLOBALTT, focusing on infrastructure management, technical support, and system maintenance to ensure secure and continuous connectivity services for business operations.',
            responsibilityGroups: [
                {
                    title: 'Web Design, Development & Digital Growth',
                    items: [
                        'Built, administered, and maintained responsive WordPress CMS websites with SEO optimization and Google Ads campaigns.',
                        'Designed UX wireframes, interactive prototypes, exhibition and event graphics, flyers, email templates, social media assets, and video/animation content to support digital marketing and engagement goals.'
                    ]
                },
                {
                    title: 'IT Support & Infrastructure',
                    items: [
                        'Delivered remote and on-site technical troubleshooting and diagnostic repair for network connectivity, OS configuration, Microsoft 365/email, and enterprise software access across distributed teams.',
                        'Collaborated cross-functionally with data owners, technical teams, and vendors to maintain reporting protocols, access controls, and Active Directory permissions.',
                        'Supported live infrastructure setups and on-site IT operations for major corporate events and exhibitions (GITEX, CABSAT, DIHAD, and Abu Dhabi Boat Show), maintaining high availability.',
                        'Authored end-user documentation, step-by-step troubleshooting guides, onboarding runbooks, and system integration standards.'
                    ]
                }
            ]
        },
        {
            company: 'Awawdeh Auto Spare Parts',
            role: 'IT Coordinator & Web Developer',
            location: 'Sharjah, UAE',
            period: 'Apr 2018 – Jan 2019',
            logo: `${import.meta.env.BASE_URL}images/awawdeh.jpg`,
            description: 'Awawdeh Auto Spare Parts is a leading automotive spare parts supplier established in 1996, specializing in new, used, and aftermarket Mercedes-Benz and BMW parts. The company serves customers across the GCC and MENA regions with a wide range of quality-graded parts, competitive pricing, and worldwide delivery through its retail and online store.',
            responsibilityGroups: [
                {
                    title: 'Web Design, Development & Digital Growth',
                    items: [
                        'Developed, administered, and maintained the e-commerce web application and CMS content updates with responsive UI/UX improvements.',
                        'Supported SEO and Google Ads campaigns alongside flyers, email templates, and social media creatives to meet digital marketing objectives.'
                    ]
                },
                {
                    title: 'IT Support & Infrastructure',
                    items: [
                        'Evaluated, maintained, and supported local IT infrastructure, ERP application backup servers, security hardware, and office LAN/Wi-Fi connectivity to preserve uptime.',
                        'Responded to, tracked, and monitored hardware, software, and application inquiries for rapid fault resolution and basic system analysis.'
                    ]
                }
            ]
        },
        {
            company: 'Bharathi Information Technologies Pvt. Ltd.',
            role: 'UI Developer',
            location: 'Kochi, Kerala, India',
            period: 'Oct 2016 – Dec 2017',
            logo: `${import.meta.env.BASE_URL}images/BIT.jpg`,
            description: 'Bharathi Information Technologies is a web and mobile application development company founded in 2011, providing services such as web design, custom web applications, mobile app development, UI/UX design, e-commerce solutions, and .NET development for global clients. 2 years back they changed thier company name to Techmaven IT Solutions Pvt. Ltd.',
            responsibilityGroups: [
                {
                    title: 'Web, UI Design & Development',
                    items: [
                        'Designed, built, and deployed responsive websites and WordPress builds, including PSD-to-HTML conversions, UX wireframes, and interactive prototypes aligned with usability and accessibility standards.',
                        'Engineered admin control-panel UI components and front-end layouts using HTML5, CSS3, Sass, JavaScript, and Bootstrap.',
                        'Supported digital marketing and SEO objectives while managing hosting, database, and file operations via cPanel and phpMyAdmin.'
                    ]
                },
                {
                    title: 'IT Support & Deployment Operations',
                    items: [
                        'Handled website deployments, environment checks, basic server/hosting troubleshooting, and ongoing technical support across Adobe Creative Suite assets (Photoshop, Illustrator, Dreamweaver).'
                    ]
                }
            ]
        },
        {
            company: 'Nehru Group of Institutions / PK DAS Institute of Medical Science',
            role: 'System Analyst (Software & Hardware)',
            location: 'Palakkad, India',
            period: 'Aug 2015 – Oct 2016',
            logo: `${import.meta.env.BASE_URL}images/PKDIMS.jpg`,
            description: 'PK DAS Institute of Medical Sciences (PKDIMS) is a super-specialty medical college and hospital in Ottapalam, Kerala, offering MBBS and postgraduate medical education along with advanced patient care. With a large multi-specialty hospital and modern campus facilities, the institution focuses on medical education, research, and high-quality healthcare services.',
            responsibilityGroups: [
                {
                    title: 'Web Design, Development & Digital Growth',
                    items: [
                        'Developed and maintained institutional web pages and updates to support usability, accessibility, and reliable uptime.',
                        'Created UI/UX graphics, visual assets, and social media marketing content to support institutional communications and outreach.'
                    ]
                },
                {
                    title: 'IT Support & Infrastructure',
                    items: [
                        'Managed technical operations for core Hospital Management Systems (HMS), patient portals, and Windows Server infrastructure to ensure uninterrupted clinical and administrative service.',
                        'Configured operating systems, user credentials, access permissions, and routine data backups while providing first-line hardware, network, printer, CCTV, and telephone support.',
                        'Delivered onboarding and hands-on employee training on software platforms, workplace tools, and system procedures.'
                    ]
                }
            ]
        }
    ];

    return (
        <div className="bg-white text-[#111]">
            <Header />
            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <header className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase">
                        Professional <span className="text-gray-400 font-light">Experience</span>
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500">
                        <Link to="/web-ai-engineering" className="px-3.5 py-1.5 rounded-full border border-gray-200 hover:border-black hover:text-black transition-colors">
                            Web &amp; AI Engineering Track →
                        </Link>
                        <Link to="/it-operations-support" className="px-3.5 py-1.5 rounded-full border border-gray-200 hover:border-black hover:text-black transition-colors">
                            IT Operations &amp; Support Track →
                        </Link>
                    </div>
                </header>

                <div className="relative border-l-2 border-gray-100 ml-3 md:ml-6 space-y-16">
                    {experiences.map((exp, idx) => (
                        <div key={idx} className="relative pl-8 md:pl-12">
                            <span className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-white bg-black shadow-sm"></span>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 block">{exp.period}</span>
                            <div className="bento-card p-8 border border-gray-100 rounded-2xl">
                                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
                                    <img src={exp.logo} alt={exp.company} className="w-12 h-12 object-contain rounded-lg border border-gray-100 p-2" />
                                    <div>
                                        <h3 className="text-xl font-bold text-black mb-1 leading-tight">{exp.role}</h3>
                                        <p className="text-sm font-medium text-gray-500">{exp.company} · {exp.location}</p>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500 leading-relaxed italic mb-8">{exp.description}</p>
                                <div className="space-y-8">
                                    {exp.responsibilityGroups.map((group, gIdx) => (
                                        <div key={gIdx}>
                                            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3">{group.title}</h4>
                                            <ul className="text-sm text-gray-600 space-y-3 leading-relaxed">
                                                {group.items.map((resp, rIdx) => (
                                                    <li key={rIdx} className="flex items-start"><span className="mr-3 text-black font-bold">•</span> {resp}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Experience;
