import { useRef } from 'react';
import { X } from 'lucide-react';
import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const projects = [
    {
        num: '01',
        type: 'Full-Stack App',
        title: 'Tea Sound',
        description:
            'TeaSound — A full-stack music streaming web application inspired by SoundCloud/Spotify, built with Next.js 14, TypeScript, and Spring Boot 3. Features Google OAuth2 authentication, song upload with UploadThing, and a MySQL-backed REST API secured with Spring Security.',
        techs: ['Next.js', 'TailwindCSS', 'Spring Boot', 'MySQL'],
        github: 'https://github.com/NhatTien1114/teasound-music-player-frontend',
        demo: '#',
        image: "/image/demo_teasound.png",
    },
    {
        num: '02',
        type: 'Full-Stack App',
        title: 'Socia',
        description:
            'Socia is a full-stack chat application for connecting people through direct messages and group conversations. Built with React, TypeScript, and Spring Boot, it features JWT authentication, a responsive chat interface, and MySQL-backed conversation and message management.',
        techs: ['React', 'TypeScript', 'TailwindCSS', 'Spring Boot', 'MySQL'],
        github: 'https://github.com/NhatTien1114/socia',
        demo: "https://socia-two.vercel.app/",
        image: "/image/demo_socia.png",
    },
]

const ProjectSection = () => {
    const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

    return (
        <section id="projects" className="relative">
            <div
                className={`section-container scroll-reveal reveal-up ${isVisible ? 'scroll-reveal-visible' : ''}`}
                ref={ref}
            >
                <h2
                    className="text-3xl md:text-5xl font-bold text-center mb-16"
                    style={{ fontFamily: 'var(--heading)' }}
                >
                    Featured{' '}
                    <span style={{ color: 'var(--text-muted)' }}>Projects</span>
                </h2>

                <div className="space-y-24 mt-5">
                    {projects.map((project, idx) => (
                        <ProjectCard key={project.num} project={project} idx={idx} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function ProjectCard({ project, idx }: { project: (typeof projects)[number]; idx: number }) {
    const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px',
    });

    const dialog = useRef<HTMLDialogElement>(null);

    return (
        <div
            ref={ref}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center scroll-reveal ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'} ${isVisible ? 'scroll-reveal-visible' : ''}`}
            style={{ direction: idx % 2 === 1 ? 'rtl' : 'ltr' }}
        >
            <button
                type="button"
                aria-label={`Enlarge ${project.title} screenshot`}
                aria-haspopup="dialog"
                onClick={() => dialog.current?.showModal()}
                className="project-thumbnail glass-card relative overflow-hidden rounded-xl aspect-video cursor-pointer"
            >
                <img src={project.image} alt={`${project.title} interface`} className="w-full h-full object-cover" />
                <span aria-hidden="true" className="img-shimmer" />
            </button>
            <dialog
                ref={dialog}
                aria-label={`${project.title} screenshot`}
                className="project-preview"
                dir="ltr"
                onClick={event => {
                    if (event.target === event.currentTarget) dialog.current?.close();
                }}
            >
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
                    <strong>{project.title}</strong>
                    <button type="button" aria-label="Close preview" className="p-2 rounded hover:bg-white/10" onClick={() => dialog.current?.close()}>
                        <X size={20} />
                    </button>
                </div>
                <div className="p-2 sm:p-4">
                    <img src={project.image} alt={`${project.title} interface`} className="preview-image" />
                </div>
            </dialog>

            {/* Project info */}
            <div style={{ direction: 'ltr' }}>
                <div className="flex items-center gap-3 mb-3">
                    <span
                        className="text-xs font-mono"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        {project.num}
                    </span>
                    <span className="w-8 h-px" style={{ background: 'var(--text-muted)' }} />
                    <span
                        className="text-xs tracking-wide"
                        style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}
                    >
                        {project.type}
                    </span>
                </div>

                <h3
                    className="text-2xl md:text-3xl font-bold mb-4"
                    style={{ fontFamily: 'var(--heading)', color: 'var(--text-primary)' }}
                >
                    {project.title}
                </h3>

                <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: 'var(--text-secondary)', fontFamily: 'var(--sans)' }}
                >
                    {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                    {project.techs.map((t: string) => (
                        <span
                            key={t}
                            className="text-xs px-3 py-1 rounded-full border"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                                fontFamily: 'var(--mono)',
                            }}
                        >
                            {t}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                    {project.github && (
                        <a
                            href={project.github}
                            className="flex items-center gap-2 text-sm transition-colors duration-300 hover:text-white"
                            style={{ color: 'var(--text-secondary)', fontFamily: 'var(--mono)' }}
                        >
                            <GithubLogo size={18} /> GitHub
                        </a>
                    )}
                    {project.demo && (
                        <a
                            href={project.demo}
                            className="flex items-center gap-2 text-sm transition-colors duration-300 hover:text-white"
                            style={{ color: 'var(--text-secondary)', fontFamily: 'var(--mono)' }}
                        >
                            <ArrowUpRight size={18} /> Visit Site
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProjectSection
