import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { itOpsCompanies } from '../../data/itOperationsJobs';

const ProjectItOps = ({ companyKey }) => {
    const company = itOpsCompanies[companyKey];
    const [lightbox, setLightbox] = useState(null); // { images: [{ src, alt }], index: number, title: string, caption?: string }

    useEffect(() => {
        if (!lightbox) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                setLightbox(null);
            } else if (e.key === 'ArrowRight' && lightbox.images.length > 1) {
                setLightbox((prev) => ({
                    ...prev,
                    index: (prev.index + 1) % prev.images.length
                }));
            } else if (e.key === 'ArrowLeft' && lightbox.images.length > 1) {
                setLightbox((prev) => ({
                    ...prev,
                    index: (prev.index - 1 + prev.images.length) % prev.images.length
                }));
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [lightbox]);

    if (!company) {
        return null;
    }

    const buildJobImages = (job) => {
        const base = import.meta.env.BASE_URL;
        const list = [{ src: `${base}${job.imageUrl}`, alt: job.imageAlt }];
        if (job.gallery && job.gallery.length > 0) {
            job.gallery.forEach((item) => {
                list.push({ src: `${base}${item.url}`, alt: item.alt });
            });
        }
        return list;
    };

    const openLightbox = (job, index = 0) => {
        const images = buildJobImages(job);
        setLightbox({
            images,
            index,
            title: job.title,
            caption: job.imageCaption
        });
    };

    return (
        <div className="bg-white text-[#111] min-h-screen">
            <Header />
            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <header className="mb-16">
                    <Link
                        to="/portfolio?tab=itops"
                        className="text-sm font-medium text-gray-400 hover:text-black transition-colors mb-8 inline-block"
                    >
                        ← Back to IT Operations &amp; Support
                    </Link>

                    <div className="bento-card p-8 border border-gray-100 rounded-2xl">
                        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
                            <img
                                src={`${import.meta.env.BASE_URL}${company.logo}`}
                                alt={company.company}
                                className="w-16 h-16 object-contain rounded-xl border border-gray-100 p-2 bg-gray-50 shrink-0"
                            />
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">
                                    {company.period} · {company.location}
                                </p>
                                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase text-black mb-1">
                                    {company.company}
                                </h1>
                                <p className="text-sm font-medium text-gray-500">{company.role}</p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{company.primaryScope}</p>
                    </div>
                </header>

                <section>
                    <div className="mb-6">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">
                            Operations Log
                        </p>
                        <h2 className="text-2xl font-bold text-black">
                            IT Operations and Support Jobs
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {company.jobs.map((job) => {
                            const mainSrc = `${import.meta.env.BASE_URL}${job.imageUrl}`;

                            return (
                                <article
                                    key={job.refId}
                                    className="bento-card p-8 border border-gray-100 rounded-2xl flex flex-col justify-between"
                                >
                                    <div>
                                        {/* Card Media Slot */}
                                        <figure className="mb-6">
                                            <button
                                                type="button"
                                                onClick={() => openLightbox(job, 0)}
                                                className="w-full aspect-video rounded-xl overflow-hidden border border-gray-100 bg-gray-50 relative group block text-left focus:outline-none focus:ring-2 focus:ring-black"
                                                aria-label={`Open full view of ${job.title}`}
                                            >
                                                <img
                                                    src={mainSrc}
                                                    alt={job.imageAlt}
                                                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                                                />
                                                <span className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <i className="fa-solid fa-expand text-white text-2xl"></i>
                                                </span>
                                            </button>

                                            {job.gallery && job.gallery.length > 0 && (
                                                <div className="grid grid-cols-5 gap-2 mt-2.5" role="group" aria-label={`${job.title} gallery thumbnails`}>
                                                    {job.gallery.map((thumb, tIdx) => (
                                                        <button
                                                            key={tIdx}
                                                            type="button"
                                                            onClick={() => openLightbox(job, tIdx + 1)}
                                                            aria-label={`View ${thumb.alt}`}
                                                            className="aspect-video rounded-lg overflow-hidden border border-gray-200 bg-gray-50 hover:border-black focus:outline-none focus:ring-2 focus:ring-black transition-colors"
                                                        >
                                                            <img
                                                                src={`${import.meta.env.BASE_URL}${thumb.url}`}
                                                                alt={thumb.alt}
                                                                className="w-full h-full object-cover hover:opacity-85 transition-opacity"
                                                            />
                                                        </button>
                                                    ))}
                                                </div>
                                            )}

                                            {job.imageCaption && (
                                                <figcaption className="text-[11px] text-gray-400 mt-2">
                                                    {job.imageCaption}
                                                </figcaption>
                                            )}
                                        </figure>

                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                            <span className="px-2.5 py-1 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                                                {job.refId}
                                            </span>
                                            <span className="text-[11px] font-semibold text-gray-400">
                                                {job.priority}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold text-black mb-3 leading-snug">{job.title}</h3>
                                        {job.summary && (
                                            <p className="text-sm text-gray-500 leading-relaxed mb-4">{job.summary}</p>
                                        )}

                                        {job.bullets && job.bullets.length > 0 && (
                                            <ul className="text-sm text-gray-600 space-y-2.5 leading-relaxed mb-6">
                                                {job.bullets.map((bullet, bIdx) => (
                                                    <li key={bIdx} className="flex items-start">
                                                        <span className="mr-2.5 text-black font-bold">•</span>
                                                        <span>{bullet}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {job.note && (
                                            <p className="text-xs italic text-gray-500 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 mb-6">
                                                {job.note}
                                            </p>
                                        )}

                                        {job.outcome && (
                                            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mb-6">
                                                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">
                                                    Resolution / Outcome
                                                </p>
                                                <p className="text-xs text-gray-600 leading-relaxed">{job.outcome}</p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-50">
                                        {job.tools.map((tool, tIdx) => (
                                            <span
                                                key={tIdx}
                                                className="px-2.5 py-1 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-medium text-gray-600"
                                            >
                                                {tool}
                                            </span>
                                        ))}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>
            </main>
            <Footer />

            {lightbox && (
                <div
                    className="fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightbox.title}
                    onClick={() => setLightbox(null)}
                >
                    <button
                        type="button"
                        onClick={() => setLightbox(null)}
                        aria-label="Close gallery preview"
                        className="absolute top-6 right-6 text-black text-3xl leading-none hover:text-gray-500"
                    >
                        &times;
                    </button>

                    <div
                        className="max-w-4xl w-full bg-white border border-gray-100 rounded-2xl p-6 shadow-sm relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden">
                            {lightbox.images.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setLightbox((prev) => ({
                                            ...prev,
                                            index: (prev.index - 1 + prev.images.length) % prev.images.length
                                        }))
                                    }
                                    aria-label="Previous image"
                                    className="absolute left-3 z-10 w-10 h-10 rounded-full bg-white/90 border border-gray-200 text-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                                >
                                    ←
                                </button>
                            )}

                            <img
                                src={lightbox.images[lightbox.index].src}
                                alt={lightbox.images[lightbox.index].alt}
                                className="w-full max-h-[70vh] object-contain"
                            />

                            {lightbox.images.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setLightbox((prev) => ({
                                            ...prev,
                                            index: (prev.index + 1) % prev.images.length
                                        }))
                                    }
                                    aria-label="Next image"
                                    className="absolute right-3 z-10 w-10 h-10 rounded-full bg-white/90 border border-gray-200 text-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                                >
                                    →
                                </button>
                            )}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-bold text-black">{lightbox.title}</h3>
                                {lightbox.caption && (
                                    <p className="text-xs text-gray-500 mt-1">{lightbox.caption}</p>
                                )}
                            </div>
                            {lightbox.images.length > 1 && (
                                <span className="text-xs font-semibold text-gray-400">
                                    {lightbox.index + 1} / {lightbox.images.length}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectItOps;
