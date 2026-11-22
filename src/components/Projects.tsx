import { projects } from '../data/portfolio'
import Reveal from './Reveal'
import Section from './Section'

function StatusBadge({ status }: { status: string }) {
    const live = status === 'Live'
    const dev = status === 'In Development'

    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium ${
                live ? 'bg-accent text-ink' : dev ? 'bg-brand-soft text-brand' : 'bg-stone text-muted'
            }`}
        >
            <span className={`size-1.5 rounded-full ${live ? 'bg-ink' : dev ? 'bg-brand' : 'bg-faint'}`} />
            {status}
        </span>
    )
}

export default function Projects() {
    return (
        <Section
            id="work"
            index="02"
            label="Work"
            title="Selected work"
            intro="A few projects across backend, infrastructure and the web."
        >
            <ol className="space-y-6">
                {projects.map((project, index) => (
                    <li key={project.name}>
                        <Reveal delay={index * 0.05}>
                            <article className="group grid gap-4 border border-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[8px_8px_0_var(--color-brand)] sm:grid-cols-[4.5rem_1fr] sm:gap-6 sm:p-9">
                                <span className="font-display text-4xl font-extrabold text-brand/20 transition-colors group-hover:text-accent-deep">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                                            {project.category}
                                        </p>
                                        <StatusBadge status={project.status} />
                                    </div>

                                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                                        {project.link ? (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-baseline gap-2 transition-colors hover:text-brand"
                                            >
                                                {project.name}
                                                <span className="font-sans text-base text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand">
                                                    ↗
                                                </span>
                                            </a>
                                        ) : (
                                            project.name
                                        )}
                                    </h3>

                                    <p className="mt-4 max-w-2xl text-[0.9375rem] leading-7 text-muted">
                                        {project.description}
                                    </p>

                                    <ul className="mt-6 flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <li
                                                key={tech}
                                                className="bg-brand-soft px-3 py-1 text-xs font-medium text-brand"
                                            >
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        </Reveal>
                    </li>
                ))}
            </ol>
        </Section>
    )
}
