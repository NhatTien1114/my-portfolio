import { DiscordLogo, Envelope, FacebookLogo, GithubLogo, LinkedinLogo, MapPin } from '@phosphor-icons/react'

const channels = [
    { label: 'Gmail', value: 'tnntien14.work@gmail.com', href: 'mailto:tnntien14.work@gmail.com', icon: Envelope },
    { label: 'GitHub', value: 'github.com/NhatTien1114', href: 'https://github.com/NhatTien1114', icon: GithubLogo },
    { label: 'LinkedIn', value: 'LinkedIn', href: 'https://www.linkedin.com/in/nhattien1114/', icon: LinkedinLogo },
    { label: 'Facebook', value: 'Facebook', href: 'https://www.facebook.com/deeptry.tien/', icon: FacebookLogo },
]

export default function Footer() {
    return (
        <footer className="contact-footer" id="contact" aria-label="Contact">
            <div className="footer-inner">
                <div className="footer-columns">
                    <div>
                        <div className="footer-brand"><span aria-hidden="true">NT</span> Nhat Tien</div>
                        <p className="footer-intro">Software engineer building full-stack applications with React, TypeScript and Spring Boot.</p>
                        <a className="footer-location" href="https://maps.app.goo.gl/Z7YnrKp5LVfVNK9u6"><MapPin /> Gò Vấp, TP. HCM</a>
                    </div>
                    <nav aria-label="Footer navigation">
                        <h2>Navigation</h2>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#tech-stack">Tech Stack</a></li>
                        </ul>
                    </nav>
                    <div>
                        <h2>Direct contact</h2>
                        <ul className="contact-links">
                            {channels.map(({ label, value, href, icon: Icon }) => (
                                <li key={label}><a href={href}><Icon aria-hidden="true" />{value}</a></li>
                            ))}
                            <li><span><DiscordLogo aria-hidden="true" />nhattien0638</span></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-base">
                    <small>© 2026 TeaTea. All rights reserved.</small>
                </div>
            </div>
        </footer>
    )
}
