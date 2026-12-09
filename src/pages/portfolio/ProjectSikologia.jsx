import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const ProjectSikologia = () => {
    return (
        <div className="bg-white text-[#111]">
            <Header />
            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <header className="mb-16">
                    <Link to="/portfolio" className="text-sm font-medium text-gray-400 hover:text-black transition-colors mb-8 inline-block">
                        ← Back to Portfolio
                    </Link>
                    <h1 className="text-5xl font-semibold tracking-tight mb-4 uppercase">SIKOLOGIA.</h1>
                    <p className="text-lg text-gray-400 font-medium">Dr. Nadia Ver 2 — Full-Stack Bilingual Platform &amp; Clinical Assessment System</p>
                </header>

                <section className="mb-16">
                    <div className="aspect-[16/9] bg-[#f9f9f9] rounded-3xl overflow-hidden border border-[#eeeeee] mb-16">
                        <img src={`${import.meta.env.BASE_URL}images/SIkologia.jpeg`} alt="Sikologia — Dr. Nadia Ver 2" className="w-full h-full object-cover" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="md:col-span-2">
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">Project Details</p>
                            <h2 className="text-2xl font-bold mb-6 text-black">Overview</h2>
                            <p className="text-sm text-gray-500 leading-relaxed mb-8">
                                Sikologia Development &amp; Guidance is a full-stack bilingual (English LTR / Arabic RTL) web platform and digital clinical assessment system built for Dr. Nadia Buhannad, Ph.D., in the United Arab Emirates. The project combines a responsive public brand and consultancy presence with a multi-step client intake, OTP verification, dynamic assessment engine, administrative dashboard, and standardized PDF/print reporting system.
                            </p>

                            <h3 className="text-base font-bold text-black mb-3">Public-Facing Website</h3>
                            <ul className="text-sm text-gray-500 leading-relaxed space-y-3 list-disc list-inside mb-8">
                                <li>Multi-page bilingual experience covering Home, About/Founder (including academic qualifications from the University of Arizona, Indiana University, and UAE University), Services/Consultancy, Assessments listing, and Contact.</li>
                                <li>Responsive mobile, tablet, and desktop layouts with logical RTL/LTR spacing, a mobile menu with safe top offset, structured section ordering (heading, grounded media with bottom border, and body copy), left/start-aligned section badges and headings, and direct WhatsApp enquiry touchpoints in both a floating button and the footer.</li>
                                <li>Custom domain management across GoDaddy and Cloudflare (including a 301 redirect from nadiabuhannad.com to sikologia.ae/founder) alongside Google Workspace mail routing (MX, SPF, DMARC) and Resend transactional email delivery.</li>
                            </ul>

                            <h3 className="text-base font-bold text-black mb-3">Clinical Assessment Application</h3>
                            <ul className="text-sm text-gray-500 leading-relaxed space-y-3 list-disc list-inside mb-8">
                                <li>Client registration and pre-assessment intake flow featuring First Name, Second Name, Email, optional/additional profile fields (such as Gender with Male/Female/No Answer, Date of Birth, Address, City/Emirate, and Country), and email-based 6-digit OTP verification with single-field entry, auto-verification, rate limiting, expiry, and attempt caps.</li>
                                <li>Dynamic assessment runner displaying the exam title in its default language above the question area, adaptive option layouts (3-per-row for compact sets, 2-per-row / 50% width when options wrap onto multiple lines or are long, and single-column on mobile/tablet), and language-matched result views.</li>
                                <li>Bilingual (English and Arabic) clinical report and print views featuring uppercase block assessment titles, bold uppercase metadata labels with normal-case values, boxed tick-marked selected options, scaled embedded question/option media, minimal footers with page numbers and copyright text, and unified PDF/print formatting.</li>
                                <li>Administrative portal supporting assessment creation, cloning/duplication, rich-text question editing (bold, lists, alignment, and formatting), user/OTP inspection, password-protected assessment deletion, and role/ownership authorization checks.</li>
                            </ul>

                            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1 mt-12">Project Impact</p>
                            <h2 className="text-2xl font-bold mb-6 text-black">Key Responsibilities</h2>
                            <ul className="text-sm text-gray-500 leading-relaxed space-y-4 list-disc list-inside">
                                <li>
                                    <span className="text-black font-medium">End-to-End Platform &amp; Assessment Engineering:</span> Built, deployed, and maintained the bilingual web application and clinical assessment workflow across staging (Vercel/Netlify) and production (GoDaddy) environments using React, Vite, Tailwind CSS, Node.js, Express, and MySQL.
                                </li>
                                <li>
                                    <span className="text-black font-medium">Public Website UX, Responsiveness &amp; Domain Operations:</span> Engineered responsive layouts across mobile, tablet, and desktop breakpoints in both English (LTR) and Arabic (RTL), structured section visual hierarchy and grounded imagery, integrated WhatsApp enquiry actions, and configured DNS, redirects, and email deliverability records.
                                </li>
                                <li>
                                    <span className="text-black font-medium">Assessment UX, Reporting &amp; Localization:</span> Designed the client intake form, responsive Date of Birth controls, email OTP flow, adaptive option grids, language-matched result screens, and unified English/Arabic PDF and print reports.
                                </li>
                                <li>
                                    <span className="text-black font-medium">Security Hardening &amp; Access Control:</span> Strengthened authentication and authorization across API routes and admin workflows, enforced strict per-user data isolation, implemented password verification prior to assessment deletion, and added OTP rate limiting, expiration, and attempt limits.
                                </li>
                                <li>
                                    <span className="text-black font-medium">AI-Augmented Engineering &amp; Prompt Architecture:</span> Leveraged AI coding and reasoning workflows to rapidly prototype features, generate structured implementation prompts, audit edge cases across RTL/LTR layouts and database updates, and iterate safely without disrupting live functionality or stored records.
                                </li>
                            </ul>
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">Collaboration</p>
                            <h2 className="text-2xl font-bold mb-6 text-black">Role &amp; Tools</h2>
                            <ul className="text-sm text-gray-500 space-y-6">
                                <li>
                                    <span className="block text-black font-medium mb-1">My Role</span>
                                    Full-Stack Web Developer &amp; IT / Systems Specialist
                                </li>
                                <li>
                                    <span className="block text-black font-medium mb-3">Tools</span>
                                    <div className="space-y-4 text-xs leading-relaxed">
                                        <div>
                                            <span className="block text-black font-medium mb-1">Frontend &amp; Styling</span>
                                            <p>React (18.2.0), Vite (5.2.2), Tailwind CSS (3.4.1) with LTR/RTL directional support, responsive grids, and unified print/PDF styling</p>
                                        </div>
                                        <div>
                                            <span className="block text-black font-medium mb-1">Backend &amp; Database</span>
                                            <p>Node.js, Express (4.19.2), MySQL with parameterized queries, authentication/authorization middleware, and OTP verification/rate-limiting controls</p>
                                        </div>
                                        <div>
                                            <span className="block text-black font-medium mb-1">Messaging, PDF &amp; Hosting</span>
                                            <p>Resend transactional email API, PDF generation/print layouts, Google Workspace DNS (MX/SPF/DMARC), Cloudflare redirects, GoDaddy production hosting, and Vercel/Netlify staging workflows</p>
                                        </div>
                                        <div>
                                            <span className="block text-black font-medium mb-1">AI &amp; Workflow Tooling</span>
                                            <p>Google Gemini API (@google/generative-ai) and AI-assisted development workflows for structured prompt design, code generation, UI/UX refinement, and security/regression auditing</p>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <span className="block text-black font-medium mb-1">Version</span>
                                    Dr. Nadia Ver 2
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default ProjectSikologia;
