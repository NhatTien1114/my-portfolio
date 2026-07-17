import { CaretDown } from '@phosphor-icons/react'
import { useEffect, useRef } from 'react'

const HeroSection = () => {
    const Particles = () => {
        const canvasRef = useRef<HTMLCanvasElement>(null)

        useEffect(() => {
            const canvas = canvasRef.current
            if (!canvas) return
            const ctx = canvas.getContext('2d')
            if (!ctx) return

            let animationId: number
            const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = []

            const resize = () => {
                canvas.width = window.innerWidth
                canvas.height = window.innerHeight
            }
            resize()
            window.addEventListener('resize', resize)

            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    size: Math.random() * 2 + 0.5,
                    opacity: Math.random() * 0.5 + 0.1,
                })
            }

            const animate = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height)
                particles.forEach((p) => {
                    p.x += p.vx
                    p.y += p.vy
                    if (p.x < 0) p.x = canvas.width
                    if (p.x > canvas.width) p.x = 0
                    if (p.y < 0) p.y = canvas.height
                    if (p.y > canvas.height) p.y = 0

                    ctx.beginPath()
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                    ctx.fillStyle = `rgba(168, 133, 247, ${p.opacity})`
                    ctx.fill()
                })
                animationId = requestAnimationFrame(animate)
            }
            animate()

            return () => {
                cancelAnimationFrame(animationId)
                window.removeEventListener('resize', resize)
            }
        }, [])

        return (
            <canvas
                ref={canvasRef}
                className="absolute inset-0 pointer-events-none"
                style={{ zIndex: 1 }}
            />
        )
    }
    const techTags = ['React', 'Node.js', 'TypeScript', 'Docker', 'MongoDB', 'Spring Boot']

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Grid background */}
            <div className="absolute inset-0 grid-bg" />

            {/* Ambient glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse, var(--glow-purple) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                }}
            />

            {/* Decorative lines */}
            <div className="absolute top-0 left-[20%] w-px h-[40%] opacity-10" style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.3), transparent)' }} />
            <div className="absolute top-[10%] right-[15%] w-px h-[35%] opacity-10" style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.2), transparent)' }} />
            <div className="absolute bottom-[20%] left-[10%] w-[25%] h-px opacity-10" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.2), transparent)' }} />

            {/* Particles */}
            <Particles />

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
                <h1
                    className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight animate-fade-in-up"
                    style={{ fontFamily: 'var(--heading)', color: 'var(--text-primary)' }}
                >
                    Greetings, I am
                </h1>
                <h1
                    className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight animate-fade-in-up-delay-1"
                    style={{
                        fontFamily: 'var(--heading)',
                        background: 'linear-gradient(135deg, #c084fc 0%, #818cf8 50%, #60a5fa 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    Nhat Tien
                </h1>

                {/* Alias */}
                <div
                    className="flex items-center justify-center gap-3 mt-6 animate-fade-in-up-delay-2"
                    style={{ color: 'var(--text-muted)' }}
                >
                    <span className="w-8 h-px" style={{ background: 'var(--text-muted)' }} />
                    <span className="text-sm tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--mono)' }}>
                        TeaTea
                    </span>
                    <span className="w-8 h-px" style={{ background: 'var(--text-muted)' }} />
                </div>

                {/* Role */}
                <p
                    className="mt-8 text-lg md:text-xl font-medium animate-fade-in-up-delay-2"
                    style={{ color: 'var(--text-secondary)', fontFamily: 'var(--sans)' }}
                >
                    Software Engineer
                </p>
                <div className="flex justify-center items-center">
                    <p
                        className="mt-3 text-sm md:text-base max-w-lg mx-auto animate-fade-in-up-delay-3"
                        style={{ color: 'var(--text-muted)', fontFamily: 'var(--sans)', lineHeight: 1.7 }}
                    >
                        Passionate about building scalable applications, crafting clean code, and turning ideas into impactful digital solutions.
                    </p>

                </div>


                {/* Tech Tags */}
                <div className="flex flex-wrap justify-center gap-3 mt-5 animate-fade-in-up-delay-4">
                    {techTags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs px-3 py-1.5 rounded-full border transition-colors duration-300"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                                fontFamily: 'var(--mono)',
                                background: 'rgba(255,255,255,0.02)',
                            }}
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-scroll-bounce">
                <div
                    className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2"
                    style={{ borderColor: 'var(--text-muted)' }}
                >
                    <div
                        className="w-1 h-2 rounded-full"
                        style={{ background: 'var(--text-muted)' }}
                    />
                </div>
                <CaretDown size={16} style={{ color: 'var(--text-muted)' }} />
            </div>
        </section>
    )
}

export default HeroSection