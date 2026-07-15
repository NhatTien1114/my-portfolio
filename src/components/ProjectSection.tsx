import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react';
import { useReveal } from '@revealjs/react';

const ProjectSection = () => {
    const ref = useReveal();
    const projects = [
        {
            num: '01',
            type: 'Web Application',
            title: 'Project Alpha',
            description:
                'A comprehensive web platform for managing and organizing team workflows. Features real-time collaboration, automated task tracking, and analytics dashboards.',
            techs: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
            github: '#',
            demo: '#',
            image: null,
        },
        {
            num: '02',
            type: 'Full-Stack App',
            title: 'Project Beta',
            description:
                'An intelligent content management system with AI-powered recommendations, user analytics, and a modern, responsive interface.',
            techs: ['Next.js', 'TypeScript', 'MongoDB', 'TailwindCSS'],
            github: '#',
            demo: null,
            image: null,
        },
    ]

    return (
        <section id="projects" className="relative">
            <div className="section-container" ref={ref}>
                <h2
                    className="text-3xl md:text-5xl font-bold text-center mb-16"
                    style={{ fontFamily: 'var(--heading)' }}
                >
                    Featured{' '}
                    <span style={{ color: 'var(--text-muted)' }}>Projects</span>
                </h2>

                <div className="space-y-24 mt-5">
                    {projects.map((project, idx) => (
                        <div
                            key={project.num}
                            className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${idx % 2 === 1 ? 'lg:direction-rtl' : ''
                                }`}
                            style={{ direction: idx % 2 === 1 ? 'rtl' : 'ltr' }}
                        >
                            {/* Screenshot placeholder */}
                            <div
                                className="glass-card overflow-hidden rounded-xl aspect-video flex items-center justify-center"
                                style={{ direction: 'ltr' }}
                            >
                                <div
                                    className="w-full h-full flex items-center justify-center"
                                    style={{
                                        background: `linear-gradient(135deg, ${idx % 2 === 0
                                            ? 'rgba(168,85,247,0.08), rgba(59,130,246,0.05)'
                                            : 'rgba(59,130,246,0.08), rgba(16,185,129,0.05)'
                                            })`,
                                    }}
                                >
                                    <span className="text-4xl opacity-20">🖼️</span>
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
                                    {project.techs.map((t) => (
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
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ProjectSection