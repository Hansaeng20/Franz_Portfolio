import { profile } from '../data/portfolio'
import { Diamonds, Steps, Zigzag } from './Decor'
import Reveal from './Reveal'

export default function Contact() {
    return (
        <section id="contact" className="relative isolate overflow-hidden bg-night py-24 text-white sm:py-32">
            <div aria-hidden="true" className="dot-grid absolute top-10 right-10 -z-10 h-32 w-48 text-white/25" />
            <Steps className="absolute bottom-12 left-8 -z-10 hidden size-16 text-accent/70 sm:block" />
            <Diamonds className="absolute right-12 bottom-14 -z-10 hidden h-36 w-4 text-accent lg:block" />

            <div className="container-page">
                <Reveal>
                    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                        <span className="size-2 bg-accent" />
                        <span className="tabular-nums">06</span>
                        <span className="h-px w-6 bg-accent/50" />
                        <span>Contact</span>
                    </p>

                    <h2 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.02] tracking-tight text-accent">
                        Let&rsquo;s build
                        <br />
                        something<span className="text-white">.</span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="mt-12 flex items-center gap-4">
                        <Zigzag className="hidden w-10 shrink-0 text-accent sm:block" />
                        <a
                            href={`mailto:${profile.email}`}
                            className="link-underline font-display text-lg font-semibold [overflow-wrap:anywhere] hover:text-accent min-[400px]:text-xl sm:text-3xl"
                        >
                            {/* Allow a line break before the @ on narrow phones instead of mid-word. */}
                            {profile.email.split('@')[0]}
                            <wbr />@{profile.email.split('@')[1]}
                        </a>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-3 text-sm font-semibold">
                        <a
                            href={`mailto:${profile.email}`}
                            className="bg-accent px-5 py-3 text-ink transition hover:bg-white"
                        >
                            Send an email
                        </a>
                        <a
                            href={profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-white/40 px-5 py-3 transition hover:border-accent hover:text-accent"
                        >
                            GitHub ↗
                        </a>
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-white/40 px-5 py-3 transition hover:border-accent hover:text-accent"
                        >
                            LinkedIn ↗
                        </a>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
