import { Braces, Database, Layers3, Wrench } from 'lucide-react'

const groups = [
    { name: 'Languages', icon: Braces, items: ['Java', 'TypeScript', 'JavaScript', 'Python'] },
    { name: 'Frameworks & runtime', icon: Layers3, items: ['Spring Boot', 'ReactJs', 'Next.js', 'Node.js'] },
    { name: 'Data & storage', icon: Database, items: ['MySQL', 'MongoDB', 'SQL Server', 'Firebase'] },
    { name: 'Development tools', icon: Wrench, items: ['Git', 'Postman', 'Docker', 'Figma'] },
]

export default function TechstackSection() {
    return (
        <section id="tech-stack" aria-labelledby="stack-title" className="relative section-atmosphere stack-section">
            <div className="section-container">
                <h2 id="stack-title" className="stack-title">Tech <span>Stack</span></h2>
                <div className="stack-grid">
                    {groups.map(({ name, icon: Icon, items }) => (
                        <article className="stack-group" key={name}>
                            <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                            <h3>{name}</h3>
                            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
