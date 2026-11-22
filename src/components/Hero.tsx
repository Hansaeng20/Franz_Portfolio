import { profile } from '../data/portfolio'
import { Curve, Diamonds, Steps, Zigzag } from './Decor'
import Reveal from './Reveal'

const highlights = [
    'Builds Laravel REST APIs, authentication and SQL databases that hold up in production.',
    'Deploys and hardens Linux / Nginx servers, with a background in networking and security.',
]

export default function Hero() {
    return (
        <section id="home" className="relative isolate overflow-hidden bg-night text-white">
            {/* Lime colour block on the right (desktop only). */}
            <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[calc(var(--gutter)+13.75rem)] bg-brand lg:block xl:w-[calc(var(--gutter)+16.25rem)]" />
            <Curve className="pointer-events-none absolute -left-10 top-24 -z-10 h-[130%] text-accent/50" />
            <Diamonds className="absolute right-10 bottom-20 hidden h-36 w-4 text-white xl:block" />

            <div className="container-page relative grid items-center gap-16 pt-32 pb-20 sm:pt-36 lg:min-h-[min(100svh,52rem)] lg:grid-cols-[1.2fr_0.8fr] lg:pb-24">
                <div className="relative">
                    <Reveal>
                        <p className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/25 px-3.5 py-1.5 text-xs text-white/85">
                            <span className="relative flex size-1.5">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                            </span>
                            Work Ready
                        </p>
                    </Reveal>

                    <Reveal delay={0.06}>
                        <p className="text-sm font-medium text-white/80 sm:text-base">
                            Hi, I&rsquo;m {profile.name}
                        </p>
                    </Reveal>

                    <Reveal delay={0.12}>
                        <h1 className="mt-4 font-display text-[clamp(2.75rem,6.5vw_+_0.25rem,7rem)] font-extrabold leading-[1.02] tracking-tight text-accent">
                            Full Stack
                            <br />
                            Developer<span className="text-white">.</span>
                        </h1>
                    </Reveal>

                    <Reveal delay={0.18}>
                        <p className="mt-7 max-w-xl text-base leading-8 text-white/90 sm:text-lg sm:leading-8">
                            {profile.introduction}
                        </p>
                    </Reveal>

                    <Reveal delay={0.24}>
                        <div className="mt-9 flex flex-wrap items-center gap-3 text-sm font-semibold">
                            <a
                                href="#work"
                                className="group inline-flex items-center gap-2 bg-accent px-5 py-3 text-ink transition hover:bg-white"
                            >
                                View my work
                                <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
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

                    <Reveal delay={0.3}>
                        <div className="mt-14 grid max-w-xl gap-6 text-sm leading-6 text-accent sm:grid-cols-2">
                            {highlights.map((text) => (
                                <p key={text}>{text}</p>
                            ))}
                        </div>
                    </Reveal>

                    <Steps className="absolute -right-2 bottom-24 hidden size-14 text-accent/80 lg:block" />
                </div>

                <Reveal delay={0.2} className="relative mx-auto w-full max-w-[22.5rem] lg:mr-0 lg:ml-auto xl:max-w-[26rem]">
                    <figure className="relative">
                        <div aria-hidden="true" className="dot-grid absolute -top-10 -left-12 h-40 w-40 text-white/45" />
                        <div aria-hidden="true" className="dot-grid absolute -right-12 bottom-6 h-36 w-28 text-white/40" />
                        <div aria-hidden="true" className="absolute -right-3 -bottom-3 h-3/4 w-3/4 bg-brand sm:-right-5 sm:-bottom-5 lg:hidden" />
                        <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 border border-white sm:translate-x-6 sm:translate-y-6" />
                        <Zigzag className="absolute top-1/2 -left-12 hidden w-9 text-accent lg:block" />

                        <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                            <img
                                src="/images/profile.png"
                                alt={profile.name}
                                className="h-full w-full object-cover object-top transition duration-700 hover:scale-[1.03]"
                            />
                        </div>
                    </figure>
                </Reveal>
            </div>
        </section>
    )
}
