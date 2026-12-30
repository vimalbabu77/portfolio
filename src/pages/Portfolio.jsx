import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const projects = {
    websites: [
        { title: 'Sikologia', img: `${import.meta.env.BASE_URL}images/SIkologia.jpeg`, desc: 'Dr. Nadia Ver 2 — High-end UI/UX...', tags: ['UX Research', 'Figma'], link: '/portfolio/sikologia' },
        { title: 'One.com Templates', img: `${import.meta.env.BASE_URL}images/onecom-templates.webp`, desc: 'Responsive website templates...', tags: ['UI Design', 'Web Development'], link: '/portfolio/onecom' },
        { title: 'IPSEOS', img: `${import.meta.env.BASE_URL}images/ipseos.webp`, desc: 'High-impact digital solutions...', tags: ['Figma', 'UI Design'], link: '/portfolio/ipseos' },
        { title: 'E-SoftSat', img: `${import.meta.env.BASE_URL}images/esoftsat.webp`, desc: 'Specialized technical operations...', tags: ['Web Development', 'PHP'], link: '/portfolio/softsat' },
        { title: 'Dr. Nadia Buhannad', img: `${import.meta.env.BASE_URL}images/nadia1.webp`, desc: 'High-end UI/UX specialized...', tags: ['UX Research', 'Figma'], link: '/portfolio/nadia' },
        { title: 'Flabba', img: `${import.meta.env.BASE_URL}images/flabba.webp`, desc: 'Optimized Figma-to-production...', tags: ['Frontend Dev', 'Tailwind CSS'], link: '/portfolio/flabba' },
        { title: 'HighEx Logistics', img: `${import.meta.env.BASE_URL}images/highexlogistics.webp`, desc: 'Streamlined web platform...', tags: ['Service Design', 'Web Solutions'], link: '/portfolio/highex' },
        { title: 'GlobalTT SS', img: `${import.meta.env.BASE_URL}images/globaltt-ss.webp`, desc: 'Comprehensive digital platform...', tags: ['Enterprise Web', 'Technical Architecture'], link: '/portfolio/globaltt' },
    ],
    uiux: [
        { title: 'shuttleIQ', img: `${import.meta.env.BASE_URL}images/shuttleiq-hero.jpg`, desc: 'Community-driven badminton booking & matchmaking platform for Dubai.', tags: ['UI/UX Architect', 'Case Study'], link: '/portfolio/shuttleiq' },
        { title: 'Perridon Webpages', img: `${import.meta.env.BASE_URL}images/perridon-hero.jpg`, desc: 'High-converting landing pages for premium travel.', tags: ['UI/UX Designer', 'Landing Pages'], link: '/portfolio/perridon' },
        { title: 'CreativeProf AI Website Builder Template', img: `${import.meta.env.BASE_URL}images/creativeprof-hero.jpg`, desc: 'Comprehensive AI-ready website builder template.', tags: ['UI/UX Designer', 'Template Design'], link: '/portfolio/creativeprof' },
        { title: 'Musician AI Website Builder Template', img: `${import.meta.env.BASE_URL}images/musician-hero.jpg`, desc: 'AI-ready website builder template for musicians & bands.', tags: ['UI/UX Designer', 'Template Design'], link: '/portfolio/musician' },
    ],
    animation: [
        { title: 'GlobalTT Intro', img: `${import.meta.env.BASE_URL}Video/GTT.webp`, desc: 'Introduction to GlobalTT satellite services.', video: `${import.meta.env.BASE_URL}Video/GLOBALTT%20INTRO.mp4` },
        { title: 'Who we are - Satellite differences', img: `${import.meta.env.BASE_URL}Video/GTT2.webp`, desc: 'Understanding satellite technologies.', video: `${import.meta.env.BASE_URL}Video/Who%20We%20Are%20-%20Satellite%20Differences.mp4` },
        { title: 'How Teleports Work', img: `${import.meta.env.BASE_URL}Video/HIW.webp`, desc: 'A look at how teleports function.', video: `${import.meta.env.BASE_URL}Video/How%20Teleports%20WOrks.mp4` },
        { title: 'GlobalTT MWC Short Video', img: `${import.meta.env.BASE_URL}Video/MWC.png`, desc: 'Highlight from MWC event.', video: `${import.meta.env.BASE_URL}Video/Globaltt%20Mwc%20Short%20Video%20Ver-4%20Min.mp4` },
        { title: 'Satellite on the Move for Drones', img: `${import.meta.env.BASE_URL}Video/SOTM.webp`, desc: 'Advanced satellite solutions for drones.', video: `${import.meta.env.BASE_URL}Video/SATELLITE%20ON%20THE%20MOVE%20FOR%20DRONES.mp4` },
    ],
    brochure: [
        { title: 'GlobalTT Profile Flyer', img: `${import.meta.env.BASE_URL}images/brochures/GTT-profileWebsite.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/A3_A4_bifold_Flayer_GLOBALTT_Profile_ENG_min.pdf` },
        { title: 'Kymeta Terminal Brochure', img: `${import.meta.env.BASE_URL}images/brochures/Kymeta.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/A4_TRIFOLD_KYMETA_BROCHURE_U_TERMINAL.pdf` },
        { title: 'Tracker Stick Brochure', img: `${import.meta.env.BASE_URL}images/brochures/tracker.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/Brochure_Tracker_Stick_A4_GLOBALTT_IPSEOS.pdf` },
        { title: 'GlobalTT Orion IP Brochure', img: `${import.meta.env.BASE_URL}images/brochures/Orin.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/GLOBALTT_Brochure_Orion_IP_A4.pdf` },
        { title: 'GlobalTT Orion Edge 2 Brochure', img: `${import.meta.env.BASE_URL}images/brochures/Orin2.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/GLOBALTT_Broshure_Orion_Edge_2_A4.pdf` },
        { title: 'GLOBALTT General Brochure', img: `${import.meta.env.BASE_URL}images/brochures/GLOBALTT.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/GLOBALTT_GENERAL_BROCHURE.pdf` },
        { title: 'Hirec 100 Brochure', img: `${import.meta.env.BASE_URL}images/brochures/Hirec 100.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/HIREC_100_WATER_REPELLENT_A4_TRIPIC_BROCHURE.pdf` },
        { title: 'IP-Satcube Version 1', img: `${import.meta.env.BASE_URL}images/brochures/SATCUBE.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/IP_SATCUBE_1IPSEOS_VERSION_1.pdf` },
        { title: 'Kymeta Brochure', img: `${import.meta.env.BASE_URL}images/brochures/Kymeta.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/Kymeta_brochure_U8_Terminal.pdf` },
        { title: 'Maritime Brochure', img: `${import.meta.env.BASE_URL}images/brochures/maritimeVSAT.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/MARITIME_BROCHURE_TRIFOLD_A4.pdf` },
        { title: 'Night Booster', img: `${import.meta.env.BASE_URL}brochures-flyers/night_booster.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/night_booster.jpg` },
        { title: 'Virtual Manager ERP', img: `${import.meta.env.BASE_URL}images/brochures/vIRTUALmANAGER.jpg`, file: `${import.meta.env.BASE_URL}brochures-flyers/VIRTUAL_MANAGER_ERP_MODL_3.pdf` },
        { title: 'WiFi Hotspot Brochure', img: `${import.meta.env.BASE_URL}brochures-flyers/A4_Brochure_Mockup_8.4_Version.png`, file: `${import.meta.env.BASE_URL}brochures-flyers/WIFI_HOTSPOT_BROCHURE_A4_TRIPIC_GLOBALTT.pdf` },
    ],
    logos: {
        logos: [
            { title: 'Awawdeh Auto', img: `${import.meta.env.BASE_URL}Graphics/logo/awawdeh-auto-spare-parts.webp` },
            { title: 'E-SoftSat', img: `${import.meta.env.BASE_URL}Graphics/logo/esoftsat-01.webp` },
            { title: 'GI', img: `${import.meta.env.BASE_URL}Graphics/logo/GI.webp` },
            { title: 'GlobalTT SS', img: `${import.meta.env.BASE_URL}Graphics/logo/GLOBALTT_SS_LOGO_ART_new_logo_1.webp` },
            { title: 'GlobalTT', img: `${import.meta.env.BASE_URL}Graphics/logo/GLOBALTT.webp` },
            { title: 'HighEX', img: `${import.meta.env.BASE_URL}Graphics/logo/HighEX-_Logo_gif.gif` },
            { title: 'iFast', img: `${import.meta.env.BASE_URL}Graphics/logo/ifast-01.webp` },
            { title: 'IPSEOS', img: `${import.meta.env.BASE_URL}Graphics/logo/ipseos_new_selected_logo_26-11-2020-01.webp` },
            { title: 'Kowalu Shop', img: `${import.meta.env.BASE_URL}Graphics/logo/KOWALU_SHOP_LOGO_DESIGN-01.webp` },
            { title: 'Logo 3', img: `${import.meta.env.BASE_URL}Graphics/logo/LOGO_3-01.webp` },
            { title: 'GlobalTT Logo', img: `${import.meta.env.BASE_URL}Graphics/logo/logo_GTT_sa-56-01-01.webp` },
        ],
        graphics: [
            { title: 'Close User Group', img: `${import.meta.env.BASE_URL}Graphics/Graphics/CLOSE_USER_GROUP_NEW_ILLUSTRATION-01456_min.webp` },
            { title: 'Clouding Banner', img: `${import.meta.env.BASE_URL}Graphics/Graphics/CLOUDING_BANNER_NEW-01-01.webp` },
            { title: 'Differences', img: `${import.meta.env.BASE_URL}Graphics/Graphics/difference_C_7_Ku__KA_all_together_-01.webp` },
            { title: 'E-SoftSat Business Card', img: `${import.meta.env.BASE_URL}Graphics/Graphics/ESOFTSAT_BUSINESS_CARD_MOCKUP.webp` },
            { title: 'Experttrust BC', img: `${import.meta.env.BASE_URL}Graphics/Graphics/Experttrust_BC_model_2.webp` },
            { title: 'Fence & Antenna 1', img: `${import.meta.env.BASE_URL}Graphics/Graphics/fence_and_antenna_system-01.webp` },
            { title: 'Fence & Antenna 2', img: `${import.meta.env.BASE_URL}Graphics/Graphics/fence_and_antenna_system-02.webp` },
            { title: 'Fence & Antenna 3', img: `${import.meta.env.BASE_URL}Graphics/Graphics/fence_and_antenna_system-03.webp` },
            { title: 'GlobalTT Coverage', img: `${import.meta.env.BASE_URL}Graphics/Graphics/FULL_GLOBE_COVERAGE_PRINT_CMYK_VERSION-01.webp` },
            { title: 'GlobalTT Bandwidth', img: `${import.meta.env.BASE_URL}Graphics/Graphics/GLOBALTT_CUG_BANDWIDTH_DISTRIBUTION.webp` },
            { title: 'Wifi Diagram 2', img: `${import.meta.env.BASE_URL}Graphics/Graphics/Point_to_Point_Wifi_Connection_Diagram_2-01.webp` },
            { title: 'Wifi Diagram 3', img: `${import.meta.env.BASE_URL}Graphics/Graphics/Point_to_Point_Wifi_Connection_Diagram_2mining_3-01.webp` },
            { title: 'Polarization', img: `${import.meta.env.BASE_URL}Graphics/Graphics/polarization-all-in-one--design-2.webp` },
            { title: 'TV Broadcasting', img: `${import.meta.env.BASE_URL}Graphics/Graphics/TV_broadcasting_Diagram_Detaild-01.webp` },
            { title: 'VSAT Extender 225', img: `${import.meta.env.BASE_URL}Graphics/Graphics/VSAT_with_OUT_Point_to_point_wifi_extender_on_every_site_225.webp` },
            { title: 'VSAT Extender', img: `${import.meta.env.BASE_URL}Graphics/Graphics/VSAT_with_Point_to_point_wifi_extender_on_every_site.webp` },
            { title: 'VSAT No Extender', img: `${import.meta.env.BASE_URL}Graphics/Graphics/VSAT_with_Point_to_point_without_wifi_extender_on_every_site.webp` },
            { title: 'Wifi Camera', img: `${import.meta.env.BASE_URL}Graphics/Graphics/Wifi_Camera_with_solar_power_and_VSAT_connected_2-01.webp` },
            { title: 'Wifi Point to Point 2', img: `${import.meta.env.BASE_URL}Graphics/Graphics/WIFI_Point_to_Point_2-01.webp` },
            { title: 'Wifi Point to Point Demo', img: `${import.meta.env.BASE_URL}Graphics/Graphics/WIFI_Point_to_Point_demo-01.webp` },
        ]
    },
    itops: [
        {
            title: 'group.ONE / one.com',
            meta: 'Sep 2023 – Dec 2026 • Dubai, UAE',
            img: `${import.meta.env.BASE_URL}images/onecom_logo.jpg`,
            isLogoThumb: true,
            desc: 'Primary SPOC for ~70 internal users; L1/L2 incident triage, endpoint staging, CMDB tracking, and Copenhagen engineering liaison.',
            tags: ['ServiceNow', 'Zendesk', 'M365 & AD', 'Intune / SCCM', 'Snipe-IT CMDB'],
            link: '/it-operations/one-com'
        },
        {
            title: 'GlobalTT / ESOFTSAT DMCC',
            meta: 'Jan 2019 – Aug 2023 • Dubai, UAE',
            img: `${import.meta.env.BASE_URL}images/GTT.png`,
            isLogoThumb: true,
            desc: 'Network & OS diagnostics, M365/AD governance, runbooks, and live IT operations for major Dubai & Abu Dhabi exhibitions.',
            tags: ['M365 & AD', 'Network Diagnostics', 'Runbooks', 'Exhibition IT'],
            link: '/it-operations/globaltt'
        },
        {
            title: 'Awawdeh Auto Spare Parts',
            meta: 'Apr 2018 – Jan 2019 • Sharjah, UAE',
            img: `${import.meta.env.BASE_URL}images/awawdeh.jpg`,
            isLogoThumb: true,
            desc: 'Local IT infrastructure, ERP backup servers, security systems, LAN/Wi-Fi, and rapid hardware/software fault resolution.',
            tags: ['ERP Backups', 'LAN / Wi-Fi', 'Security Systems', 'Hardware Support'],
            link: '/it-operations/awawdeh'
        },
        {
            title: 'Nehru Group / PK DAS Institute of Medical Science',
            meta: 'Aug 2015 – Oct 2016 • Palakkad, India',
            img: `${import.meta.env.BASE_URL}images/PKDIMS.jpg`,
            isLogoThumb: true,
            desc: 'Hospital Management System (HMS) & patient portal operations, Windows Server infrastructure, backups, CCTV/telephony, and staff training.',
            tags: ['HMS Operations', 'Windows Server', 'Backups & Access', 'CCTV / Telephony'],
            link: '/it-operations/pkdas'
        }
    ]
};

const Portfolio = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const initialTab = searchParams.get('tab');
    const validTabs = ['websites', 'uiux', 'itops', 'animation', 'brochure', 'logos'];
    const [activeTab, setActiveTab] = useState(validTabs.includes(initialTab) ? initialTab : 'websites');
    const [modalContent, setModalContent] = useState(null);

    useEffect(() => {
        const paramTab = searchParams.get('tab');
        if (paramTab && validTabs.includes(paramTab) && paramTab !== activeTab) {
            setActiveTab(paramTab);
        }
    }, [searchParams]);

    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
        setSearchParams(tabId === 'websites' ? {} : { tab: tabId }, { replace: true });
    };

    const tabs = [
        { id: 'websites', name: 'Websites & Templates' },
        { id: 'uiux', name: 'UI UX Projects' },
        { id: 'itops', name: 'IT Operations & Support' },
        { id: 'animation', name: 'Animation & Video Projects' },
        { id: 'brochure', name: 'Brochure and Flyers' },
        { id: 'logos', name: 'Logos and Graphics' },
    ];

    const renderProjects = () => {
        if (activeTab === 'logos') {
            return (
                <>
                    <div className="col-span-full mt-6">
                        <h3 className="text-2xl font-bold text-black">Logos</h3>
                    </div>
                    {projects.logos.logos.map((project, idx) => renderCard(project, idx))}
                    <div className="col-span-full mt-12">
                        <h3 className="text-2xl font-bold text-black">Graphics</h3>
                    </div>
                    {projects.logos.graphics.map((project, idx) => renderCard(project, idx))}
                </>
            );
        }
        return projects[activeTab].map((project, idx) => renderCard(project, idx));
    };

    const renderCard = (project, idx) => {
        const handleCardClick = (e) => {
            if (project.video) { e.preventDefault(); setModalContent({ type: 'video', src: project.video }); }
            else if (project.file) { e.preventDefault(); setModalContent({ type: 'file', src: project.file }); }
            else if (project.caseStudy) { e.preventDefault(); setModalContent({ type: 'caseStudy', project }); }
            else if (!project.link) { e.preventDefault(); setModalContent({ type: 'image', src: project.img }); }
        };

        const CardContent = (
            <>
                <div>
                    <div
                        className={`aspect-video ${project.isLogoThumb ? 'bg-gray-50 border border-gray-100' : 'bg-black'} rounded-xl overflow-hidden mb-6 relative cursor-pointer`}
                        onClick={handleCardClick}
                    >
                        <img
                            src={project.img}
                            alt={project.title}
                            className={`w-full h-full ${project.isLogoThumb ? 'object-contain p-6' : 'object-cover'} group-hover:opacity-80 transition-opacity`}
                        />
                        {(project.video || project.file || !project.link) && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all opacity-0 group-hover:opacity-100">
                                <i className={`fa-solid ${project.video ? 'fa-play' : 'fa-expand'} text-white text-4xl`}></i>
                            </div>
                        )}
                    </div>
                    {project.meta && (
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1.5">{project.meta}</p>
                    )}
                    <h2 className="text-xl font-bold text-black mb-2">{project.title}</h2>
                    {project.desc && <p className="text-sm text-gray-500 leading-relaxed">{project.desc}</p>}
                </div>
                {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-gray-50">
                        {project.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="px-2.5 py-1 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-medium text-gray-600">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </>
        );

        return project.link ? (
            <Link key={idx} to={project.link} className="bento-card p-8 border border-gray-100 rounded-2xl group flex flex-col justify-between overflow-hidden">
                {CardContent}
            </Link>
        ) : (
            <div
                key={idx}
                onClick={project.caseStudy ? () => setModalContent({ type: 'caseStudy', project }) : undefined}
                className={`bento-card p-8 border border-gray-100 rounded-2xl group flex flex-col justify-between overflow-hidden ${project.caseStudy ? 'cursor-pointer' : ''}`}
            >
                {CardContent}
            </div>
        );
    };

    return (
        <div className="bg-white text-[#111]">
            <Header />
            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <header className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase">Selected <span className="text-gray-400 font-light">Projects</span></h1>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500">
                        <Link to="/web-ai-engineering" className="px-3.5 py-1.5 rounded-full border border-gray-200 hover:border-black hover:text-black transition-colors">
                            Web &amp; AI Engineering Track →
                        </Link>
                        <Link to="/it-operations-support" className="px-3.5 py-1.5 rounded-full border border-gray-200 hover:border-black hover:text-black transition-colors">
                            IT Operations &amp; Support Track →
                        </Link>
                    </div>
                </header>

                <div role="tablist" aria-label="Portfolio categories" className="flex flex-wrap gap-4 mb-12 border-b border-gray-100 pb-4">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            id={`tab-${tab.id}`}
                            aria-selected={activeTab === tab.id}
                            aria-controls="portfolio-tabpanel"
                            onClick={() => handleTabChange(tab.id)}
                            className={`text-sm font-bold pb-4 border-b-2 transition-colors ${activeTab === tab.id ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                        >
                            {tab.name}
                        </button>
                    ))}
                </div>

                <div role="tabpanel" id="portfolio-tabpanel" aria-labelledby={`tab-${activeTab}`} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {renderProjects()}
                </div>
            </main>
            <Footer />

            {modalContent && (
                <div className="fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
                    <button onClick={() => setModalContent(null)} aria-label="Close modal" className="absolute top-6 right-6 text-black text-3xl leading-none">&times;</button>
                    {modalContent.type === 'video' && <video src={modalContent.src} controls className="max-w-4xl w-full rounded-xl" autoPlay />}
                    {modalContent.type === 'file' && <iframe src={modalContent.src} title="Project document" className="max-w-4xl w-full h-[80vh] rounded-xl border border-gray-100" />}
                    {modalContent.type === 'image' && <img src={modalContent.src} alt="Project preview" className="max-w-4xl w-full rounded-xl border border-gray-100" />}
                    {modalContent.type === 'caseStudy' && (
                        <div className="max-w-2xl w-full bg-white border border-gray-100 rounded-2xl p-8 shadow-sm max-h-[85vh] overflow-y-auto">
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-2">
                                {modalContent.project.caseStudy.period} • {modalContent.project.caseStudy.location}
                            </p>
                            <h2 className="text-2xl font-bold text-black mb-1">{modalContent.project.title}</h2>
                            <p className="text-sm font-medium text-gray-500 mb-6">{modalContent.project.caseStudy.role}</p>
                            <p className="text-sm text-gray-600 leading-relaxed mb-6">{modalContent.project.caseStudy.summary}</p>
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Key Operations &amp; Deliverables</p>
                            <ul className="text-sm text-gray-500 space-y-2.5 leading-relaxed mb-6">
                                {modalContent.project.caseStudy.highlights.map((item, hIdx) => (
                                    <li key={hIdx} className="flex items-start">
                                        <span className="mr-2 text-black">•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                                {modalContent.project.tags.map((tag, tIdx) => (
                                    <span key={tIdx} className="px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-xs font-medium text-gray-600">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Portfolio;
