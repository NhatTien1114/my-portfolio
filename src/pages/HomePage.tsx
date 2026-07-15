import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import ProjectSection from '@/components/ProjectSection'
import TechstackSection from '@/components/TechstackSection'
import { useEffect, useRef } from 'react'

const useReveal = () => {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        el.style.opacity = '0'
        el.style.transform = 'translateY(40px)'
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease'

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.style.opacity = '1'
                    el.style.transform = 'translateY(0)'
                    observer.unobserve(el)
                }
            },
            { threshold: 0.15 }
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return ref
}


const HomePage = () => {
    return (
        <div className="w-full" style={{ background: 'var(--bg-primary)' }}>
            <HeroSection />
            <AboutSection />
            <ProjectSection />
            <TechstackSection />
            <ContactSection />
            <Footer />
        </div>
    )
}

export default HomePage