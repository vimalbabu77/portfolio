import { useState } from 'react';
import { Link } from 'react-router-dom';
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
    }
};

const Portfolio = () => {
    const [activeTab, setActiveTab] = useState('websites');
    const [modalContent, setModalContent] = useState(null);

    const tabs = [
        { id: 'websites', name: 'Websites & Templates' },
        { id: 'uiux', name: 'UI UX Projects' },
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
        const CardContent = (
            <>
                <div className="aspect-video bg-black rounded-xl overflow-hidden mb-6 relative cursor-pointer" onClick={(e) => { 
                    if (project.video) { e.preventDefault(); setModalContent({ type: 'video', src: project.video }); }
                    else if (project.file) { e.preventDefault(); setModalContent({ type: 'file', src: project.file }); }
                    else if (!project.link) { e.preventDefault(); setModalContent({ type: 'image', src: project.img }); }
                    // If project.link exists and no video/file, we don't call preventDefault, allowing Link to handle it
                }}>
                    <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
                    {(project.video || project.file || !project.link) && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all">
                            <i className={`fa-solid ${project.video ? 'fa-play' : 'fa-expand'} text-white text-4xl`}></i>
                        </div>
                    )}
                </div>
                <h2 className="text-xl font-bold text-black mb-2">{project.title}</h2>
                {project.desc && <p className="text-sm text-gray-500 leading-relaxed">{project.desc}</p>}
            </>
        );

        return project.link ? (
            <Link key={idx} to={project.link} className="bento-card p-8 border border-gray-100 rounded-2xl group flex flex-col justify-between overflow-hidden">
                {CardContent}
            </Link>
        ) : (
            <div key={idx} className="bento-card p-8 border border-gray-100 rounded-2xl group flex flex-col justify-between overflow-hidden">
                {CardContent}
            </div>
        );
    };

    return (
        <div className="bg-white text-[#111]">
            <Header />
            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <header className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 uppercase">Selected <span className="text-gray-400 font-light">Projects</span></h1>
                </header>

                <div className="flex flex-wrap gap-4 mb-12 border-b border-gray-100 pb-4">
                    {tabs.map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`text-sm font-bold pb-4 border-b-2 ${activeTab === tab.id ? 'border-black' : 'border-transparent text-gray-400'}`}>
                            {tab.name}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {renderProjects()}
                </div>
            </main>
            <Footer />

            {modalContent && (
                <div className="fixed inset-0 bg-white z-50 flex items-center justify-center p-4">
                    <button onClick={() => setModalContent(null)} className="absolute top-4 right-4 text-black text-3xl">&times;</button>
                    {modalContent.type === 'video' && <video src={modalContent.src} controls className="max-w-4xl w-full rounded-xl" autoPlay />}
                    {modalContent.type === 'file' && <iframe src={modalContent.src} className="max-w-4xl w-full h-[80vh] rounded-xl border border-gray-100" />}
                    {modalContent.type === 'image' && <img src={modalContent.src} className="max-w-4xl w-full rounded-xl border border-gray-100" />}
                </div>
            )}
        </div>
    );
};

export default Portfolio;
