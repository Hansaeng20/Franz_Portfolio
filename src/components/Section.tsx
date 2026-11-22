import type { ReactNode } from 'react'
import Reveal from './Reveal'

type SectionProps = {
    id: string
    index: string
    label: string
    title: ReactNode
    intro?: ReactNode
    children: ReactNode
}

/** Shared section shell: numbered label, bold display title, content. */
export default function Section({ id, index, label, title, intro, children }: SectionProps) {
    return (
        <section id={id} className="py-20 sm:py-24 lg:py-28">
            <div className="container-page">
                <Reveal>
                    <div className="mb-12 sm:mb-16">
                        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                            <span className="size-2 bg-accent ring-1 ring-brand" />
                            <span className="tabular-nums">{index}</span>
                            <span className="h-px w-6 bg-brand/40" />
                            <span>{label}</span>
                        </p>

                        <h2 className="mt-5 font-display text-[2.125rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">
                            {title}
                            <span className="text-brand">.</span>
                        </h2>
                        {intro && (
                            <p className="mt-5 max-w-2xl text-[0.9375rem] leading-7 text-muted sm:text-base sm:leading-8">{intro}</p>
                        )}
                    </div>
                </Reveal>

                {children}
            </div>
        </section>
    )
}
