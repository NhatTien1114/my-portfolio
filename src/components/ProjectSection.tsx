import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import demoTeasound from '../assets/images/demo_teasound.png';
import demoElearning from '../assets/images/demo_elearning.png';

const ProjectSection = () => {
    const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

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
            image: demoTeasound,
        },
        {
            num: '02',
            type: 'Web App',
            title: 'Ucademy',
            description:
                'Ucademy is a comprehensive learning management system (LMS) built with NextJS, Tailwind CSS, and MongoDB. It features secure email/password authentication, real-time course content synchronization, student progress tracking, interactive course materials, and a robust admin dashboard for content management and user analytics.',
            techs: ['Next.js', 'TailwindCSS', 'MongoDB'],
            github: 'https://github.com/NhatTien1114/nextjs-e-learning',
            demo: "https://ucademy-nhattien1114s-projects.vercel.app/",
            image: demoElearning,
        },
    ]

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

function ProjectCard({ project, idx }: { project: any; idx: number }) {
    const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px',
    });

    return (
        <div
            ref={ref}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center scroll-reveal ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'} ${isVisible ? 'scroll-reveal-visible' : ''}`}
            style={{ direction: idx % 2 === 1 ? 'rtl' : 'ltr' }}
        >
            {/* Screenshot placeholder */}
            <div
                className="glass-card overflow-hidden rounded-xl aspect-video flex items-center justify-center"
                style={{ direction: 'ltr' }}
            >
                <div
                    className="w-full h-full flex items-center justify-center relative"
                    style={{
                        background: `linear-gradient(135deg, ${idx % 2 === 0
                            ? 'rgba(168,85,247,0.08), rgba(59,130,246,0.05)'
                            : 'rgba(59,130,246,0.08), rgba(16,185,129,0.05)'
                            })`,
                    }}
                >
                    {project.image ? (
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-4xl opacity-20">🖼️</span>
                    )}
                    <div className="absolute inset-0 img-shimmer pointer-events-none"></div>
                </div>
            </div>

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