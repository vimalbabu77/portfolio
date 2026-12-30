import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ItOperationsSupport = () => {
    const coreHighlights = [
        {
            title: 'Enterprise SPOC & L1/L2 SLA/SLO Triage',
            desc: 'Primary single point of contact for ~70 internal users at group.ONE / one.com, resolving and escalating software, access, email, and hardware tickets in ServiceNow and Zendesk.'
        },
        {
            title: 'M365, Identity & Endpoint Lifecycle',
            desc: 'Administered Microsoft 365, Active Directory accounts/permissions, LAN/Wi-Fi, and VPN, while staging Windows 10/11, macOS, and Linux devices via Intune, SCCM, Azure Admin, and RDP.'
        },
        {
            title: 'CMDB Asset Tracking & KEDB Governance',
            desc: 'Maintained hardware/software inventories in CMDB and Snipe-IT, enforced change management, authored KEDB root-cause notes, and liaised with Copenhagen engineering teams.'
        },
        {
            title: 'Live Exhibition & Campus IT Operations',
            desc: 'Supported mission-critical on-site IT setups for GITEX, CABSAT, DIHAD, and Abu Dhabi Boat Show, plus hospital/campus HMS, Windows Server, backups, and CCTV/telephony systems.'
        }
    ];

    const targetRoles = [
        {
            title: 'IT Helpdesk Specialist / Service Desk Engineer',
            stack: ['ServiceNow', 'Zendesk', 'L1 / L2 Triage', 'Campus / AV Support'],
            desc: 'Delivering responsive, SLA-driven L1/L2 user support, ticket lifecycle management, and classroom/AV & workplace troubleshooting—including university and campus IT environments such as UAEU-style operations.'
        },
        {
            title: 'IT Support & Operations Engineer',
            stack: ['Intune & SCCM', 'Snipe-IT / CMDB', 'SLA / SLO', 'Change Management'],
            desc: 'Managing end-to-end endpoint staging, onboarding/offboarding, KEDB documentation, hardware/OS monitoring, and cross-team engineering escalation.'
        },
        {
            title: 'Systems & Infrastructure Administrator',
            stack: ['Windows Server', 'M365 & Entra ID', 'AD & GPOs', 'LAN / WAN / VPN'],
            desc: 'Administering Microsoft 365, Active Directory & Group Policies, network switching, Wi-Fi/VPN connectivity, backups, and firewall/infrastructure operations.'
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
                        <Link to="/web-ai-engineering" className="hover:text-black transition-colors">Switch to Web &amp; AI Track →</Link>
                    </div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Career Track 02</p>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase">
                        IT Operations &amp; <span className="text-gray-400 font-light">Infrastructure Support</span>
                    </h1>
                    <p className="text-sm text-gray-500 max-w-3xl leading-relaxed">
                        ITIL® Foundation v5 certified IT Administrator &amp; Support Specialist with 9+ years keeping corporate, medical, and live-event environments running smoothly across the UAE and India.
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
                        <Link to="/skills" className="px-6 py-2.5 bg-black text-white text-sm font-bold rounded-full hover:bg-gray-800 transition-colors">
                            View IT Skills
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

export default ItOperationsSupport;
