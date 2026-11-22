import { profile } from '../data/portfolio'
import Reveal from './Reveal'
import Section from './Section'

const facts = [
    { label: 'Degree', value: 'BS Information Technology' },
    { label: 'University', value: 'National University' },
    { label: 'Major', value: 'Mobile & Web Applications' },
    { label: 'Based in', value: profile.location },
]

export default function About() {
    return (
        <Section
            id="about"
            index="01"
            label="About"
            title={
                <>
                    From the API layer
                    <br />
                    <span className="text-brand">down to the server</span>
                </>
            }
        >
            <div className="grid items-start gap-14 lg:grid-cols-[1fr_20rem] xl:grid-cols-[1fr_22rem]">
                <Reveal className="max-w-2xl space-y-5 text-base leading-8 text-muted lg:text-lg lg:leading-9">
                    <p>{profile.about}</p>
                    <p>
                        I enjoy understanding how applications work end to end, from
                        writing the code to deploying it in production and keeping
                        it secure.
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <dl className="relative bg-night p-7 text-white shadow-[10px_10px_0_var(--color-brand)]">
                        {facts.map((fact) => (
                            <div key={fact.label} className="border-b border-white/15 py-3.5 first:pt-0 last:border-0 last:pb-0">
                                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                                    {fact.label}
                                </dt>
                                <dd className="mt-1 text-[0.9375rem]">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </div>
        </Section>
    )
}
