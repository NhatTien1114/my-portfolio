import { Code, Database, Terminal, Cloud } from "@phosphor-icons/react";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";
import profileImg from '../assets/image/avatar.jpg';

const AboutSection = () => {
    const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
    const gridRef = useStaggerReveal<HTMLDivElement>({ staggerDelay: 120 });

    const skills = [
        { icon: <Code size={22} weight="duotone" />, title: 'Frontend Development', techs: 'React, Angular, Next.js, TailwindCSS' },
        { icon: <Terminal size={22} weight="duotone" />, title: 'Backend Engineering', techs: 'Node.js, SpringBoot, Rest API' },
        { icon: <Database size={22} weight="duotone" />, title: 'Database Management', techs: 'SQL Server, MongoDB, MySQL' },
        { icon: <Cloud size={22} weight="duotone" />, title: 'DevOps & Infrastructure', techs: 'Docker, CI/CD, Git' },
    ]

    return (
        <section id="about" className="relative" style={{ background: 'var(--bg-secondary)' }}>
            <div
                className={`section-container scroll-reveal reveal-up ${isVisible ? 'scroll-reveal-visible' : ''}`}
                ref={ref}
            >
                {/* Section title */}
                <h2
                    className="text-3xl md:text-5xl font-bold text-center mb-16"
                    style={{ fontFamily: 'var(--heading)' }}
                >
                    About{' '}
                    <span style={{ color: 'var(--text-muted)' }}>Myself</span>
                </h2>

                {/* 2-column layout */}
                <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-10 items-start">
                    {/* Avatar Card */}
                    <div className="glass-card p-1 overflow-hidden">
                        {/* Placeholder avatar area */}
                        <div
                            className="w-full aspect-square rounded-lg flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)' }}
                        >
                            <img src={profileImg} alt="Profile" className="w-full h-full object-cover" />
                        </div>

                        {/* Stats bar */}
                        <div className="grid grid-cols-3 divide-x divide-white/5 mt-1">
                            {[
                                { value: 'Junior', label: 'Academic Year' },
                                { value: '5+', label: 'Projects' },
                                { value: '10+', label: 'Technical Skills' },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center py-4">
                                    <p className="text-lg font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--heading)' }}>
                                        {stat.value}
                                    </p>
                                    <p className="text-[11px] mt-1" style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bio + Skills */}
                    <div>
                        {/* Divider */}
                        <div className="w-24 h-px mb-6" style={{ background: 'var(--border-subtle)' }} />

                        <h3
                            className="text-xl font-semibold mb-4"
                            style={{ fontFamily: 'var(--heading)', color: 'var(--text-primary)' }}
                        >
                            Software Engineer
                        </h3>

                        <p
                            className="text-sm leading-relaxed mb-3"
                            style={{ color: 'var(--text-secondary)', fontFamily: 'var(--sans)' }}
                        >
                            I am a passionate software engineer with a strong interest in building scalable web applications and crafting clean, maintainable code. I focus on creating user-centric solutions that combine modern technologies with thoughtful design.
                        </p>
                        <p
                            className="text-sm leading-relaxed mb-8"
                            style={{ color: 'var(--text-secondary)', fontFamily: 'var(--sans)' }}
                        >
                            I am actively seeking opportunities to apply my technical expertise across the full software development stack, with a focus on delivering impactful digital products.
                        </p>

                        {/* Technical Skills label */}
                        <p
                            className="text-[11px] tracking-[0.2em] uppercase mb-4"
                            style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}
                        >
                            Technical Skills
                        </p>

                        {/* Skills grid */}
                        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3" ref={gridRef}>
                            {skills.map((skill) => (
                                <div
                                    key={skill.title}
                                    className="glass-card px-4 py-4 flex items-start gap-3 scroll-reveal-child"
                                    data-reveal-child
                                >
                                    <span style={{ color: 'var(--accent-purple)' }}>{skill.icon}</span>
                                    <div>
                                        <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--sans)' }}>
                                            {skill.title}
                                        </p>
                                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>
                                            {skill.techs}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection