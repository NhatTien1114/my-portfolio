import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import ProjectSection from '@/components/ProjectSection'
import TechstackSection from '@/components/TechstackSection'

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