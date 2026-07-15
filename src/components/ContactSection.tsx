import { DiscordLogo, Envelope, FacebookLogo, GithubLogo, LinkedinLogo, MapPin } from '@phosphor-icons/react';
import { useReveal } from '@revealjs/react'

const ContactSection = () => {
    const ref = useReveal();

    const contacts = [
        { icon: <GithubLogo size={28} weight="duotone" />, label: 'GitHub', value: 'TeaTea', href: '#', featured: true },
        { icon: <LinkedinLogo size={28} weight="duotone" />, label: 'LinkedIn', value: 'TeaTea', href: '#', featured: true },
        { icon: <FacebookLogo size={28} weight="duotone" />, label: 'Facebook', value: 'TeaTea', href: '#', featured: false },
        { icon: <Envelope size={28} weight="duotone" />, label: 'Gmail', value: 'teatea@email.com', href: '#', featured: false },
        { icon: <DiscordLogo size={28} weight="duotone" />, label: 'Discord', value: 'teatea', href: '#', featured: false },
        { icon: <MapPin size={28} weight="duotone" />, label: 'Location', value: 'Vietnam', href: '#', featured: false },
    ]


    const featured = contacts.filter((c) => c.featured)
    const regular = contacts.filter((c) => !c.featured)

    return (
        <section id="contact" className="relative">
            <div className="section-container" ref={ref}>
                <h2
                    className="text-3xl md:text-5xl font-bold text-center mb-16"
                    style={{ fontFamily: 'var(--heading)' }}
                >
                    Let's{' '}
                    <span style={{ color: 'var(--text-muted)' }}>Connect</span>
                </h2>

                {/* Featured cards */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-4">
                    {featured.map((c) => (
                        <a
                            key={c.label}
                            href={c.href}
                            className="glass-card flex items-center gap-4 px-6 py-5 group"
                        >
                            <span
                                className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300"
                                style={{
                                    background: 'rgba(168, 85, 247, 0.1)',
                                    color: 'var(--accent-purple)',
                                }}
                            >
                                {c.icon}
                            </span>
                            <div>
                                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--sans)' }}>
                                    {c.label}
                                </p>
                                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>
                                    {c.value}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Regular cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
                    {regular.map((c) => (
                        <a
                            key={c.label}
                            href={c.href}
                            className="glass-card flex flex-col items-center justify-center py-5 gap-3 group"
                        >
                            <span
                                className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300"
                                style={{
                                    background: 'rgba(255,255,255,0.04)',
                                    color: 'var(--text-secondary)',
                                }}
                            >
                                {c.icon}
                            </span>
                            <div className="text-center">
                                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--sans)' }}>
                                    {c.label}
                                </p>
                                <p
                                    className="text-[11px] mt-0.5 truncate max-w-[120px]"
                                    style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}
                                >
                                    {c.value}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ContactSection