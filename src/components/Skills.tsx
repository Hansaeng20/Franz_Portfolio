import { skills } from '../data/portfolio'
import Reveal from './Reveal'
import Section from './Section'

/** Widen the last card so a short final row has no empty gap (2 columns on sm, 3 on lg). */
function lastCardSpan(count: number) {
    const sm = count % 2 === 1 ? 'sm:col-span-2' : ''
    const lg = count % 3 === 1 ? 'lg:col-span-3' : count % 3 === 2 ? '' : 'lg:col-span-1'
    return `${sm} ${lg}`.trim() || undefined
}

export default function Skills() {
    return (
        <Section id="skills" index="04" label="Skills" title="Toolkit">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map((group, i) => (
                    <Reveal
                        key={group.category}
                        delay={(i % 2) * 0.08}
                        className={i === skills.length - 1 ? lastCardSpan(skills.length) : undefined}
                    >
                        <div className="h-full border-t-4 border-brand bg-white p-7 ring-1 ring-line">
                            <h3 className="flex items-center gap-3 font-display text-lg font-bold">
                                <span className="size-2.5 rotate-45 bg-accent ring-1 ring-brand" />
                                {group.category}
                            </h3>
                            <ul className="mt-5 flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <li
                                        key={item}
                                        className="border border-line px-3 py-1.5 text-sm text-muted"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    )
}
