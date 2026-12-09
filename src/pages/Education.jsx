import Header from '../components/Header';
import Footer from '../components/Footer';

const Education = () => {
    const degrees = [
        {
            degree: 'Master of Computer Applications (MCA)',
            institution: 'University of Calicut',
            year: '2014',
            grade: 'First Class (CGPA: 7.2)',
            highlights: [
                'Graduated with First Class (CGPA: 7.2).',
                'Coordinated final-year student projects for the Education Management System.',
                'Elected as Association Secretary and led the successful execution of multiple inter-college meets and events, including Prayana.'
            ]
        },
        {
            degree: 'Bachelor of Computer Applications (BCA)',
            institution: 'Bharathiar University',
            year: '2011',
            grade: 'First Class (CGPA: 6.5)',
            highlights: [
                'Graduated with First Class (CGPA: 6.5).',
                'Served as Hostel Secretary for two years.'
            ]
        }
    ];

    const certifications = [
        { title: 'ITIL® Foundation Version 5', issuer: 'PeopleCert' },
        { title: 'Copilot & Agent Administration Fundamentals', issuer: 'Udemy' },
        { title: 'Foundation of IT Infrastructure', issuer: 'Simplilearn' },
        { title: 'AI Fluency Framework & Foundations', issuer: 'Anthropic' },
        { title: 'Claude 101', issuer: 'Anthropic' },
        { title: 'Docker with Hands on Coding Exercises in DevOps', issuer: 'Udemy' },
        { title: 'GIT Training', issuer: 'Simplilearn' },
        { title: 'Agile Project Management Foundation', issuer: 'Udemy' }
    ];

    return (
        <div className="bg-white text-[#111] min-h-screen">
            <Header />
            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <header className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 uppercase">
                        Education <span className="text-gray-400 font-light">&amp; Certifications</span>
                    </h1>
                    <p className="text-sm text-gray-500 max-w-2xl">
                        Academic degrees and professional certifications across IT service management, AI, DevOps, and agile delivery.
                    </p>
                </header>

                {/* Academic Education */}
                <section className="mb-16">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-6">Academic Qualifications</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {degrees.map((edu, idx) => (
                            <div key={idx} className="bento-card p-8 border border-gray-100 rounded-2xl flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between gap-4 mb-4">
                                        <span className="px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-[11px] font-semibold text-black">
                                            {edu.year}
                                        </span>
                                        <span className="text-xs font-medium text-gray-400">{edu.grade}</span>
                                    </div>
                                    <h2 className="text-xl font-bold text-black mb-1">{edu.degree}</h2>
                                    <p className="text-sm font-medium text-gray-500 mb-6">{edu.institution}</p>
                                    <ul className="text-sm text-gray-500 space-y-2.5 leading-relaxed">
                                        {edu.highlights.map((item, i) => (
                                            <li key={i} className="flex items-start">
                                                <span className="mr-2 text-black">•</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Certifications */}
                <section>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-6">Professional Certifications</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {certifications.map((cert, idx) => (
                            <div key={idx} className="bento-card p-8 border border-gray-100 rounded-2xl flex flex-col justify-between">
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-[11px] font-semibold text-gray-600 mb-4">
                                        {cert.issuer}
                                    </span>
                                    <h3 className="text-lg font-bold text-black leading-snug">{cert.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Education;
