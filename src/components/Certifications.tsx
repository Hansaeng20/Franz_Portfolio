import type { IconType } from 'react-icons'
import { SiCisco, SiComptia, SiGoogle, SiGooglecloud, SiPearson } from 'react-icons/si'
import { LuAward } from 'react-icons/lu'
import { certifications, type Certification } from '../data/portfolio'
import Reveal from './Reveal'
import Section from './Section'

// Issuer logos used as the badge when no badge image is provided.
// Certiport is a Pearson company, so it uses the Pearson mark.
const issuerIcons: Record<string, IconType> = {
    Cisco: SiCisco,
    Google: SiGoogle,
    'Google Cloud': SiGooglecloud,
    Certiport: SiPearson,
    CompTIA: SiComptia,
}

function Badge({ certification }: { certification: Certification }) {
    if (certification.badge) {
        return (
            <img
                src={certification.badge}
                alt={`${certification.name} badge`}
                loading="lazy"
                className="size-11 shrink-0 object-contain sm:size-14"
            />
        )
    }

    const Icon = issuerIcons[certification.issuer] ?? LuAward
    return (
        <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center sm:size-14 justify-center rounded-full border border-line bg-stone text-muted transition-colors group-hover:border-brand group-hover:text-brand"
        >
            <Icon className="size-6" />
        </span>
    )
}

/**
 * Column span for the last card so it fills whatever is left of its row
 * (2 columns on sm, 3 on lg, 4 on 2xl). Class names are written out in full so Tailwind picks them up.
 */
function fillLastRow(count: number) {
    const sm = ['', 'sm:col-span-2'][count % 2]
    const lg = ['lg:col-span-1', 'lg:col-span-3', 'lg:col-span-2'][count % 3]
    const xxl = ['2xl:col-span-1', '2xl:col-span-4', '2xl:col-span-3', '2xl:col-span-2'][count % 4]
    return `${sm} ${lg} ${xxl}`.trim()
}

export default function Certifications() {
    return (
        <Section
            id="certifications"
            index="05"
            label="Credentials"
            title="Certifications"
        >
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {certifications.map((certification, i) => (
                    <li
                        key={certification.name}
                        className={i === certifications.length - 1 ? fillLastRow(certifications.length) : undefined}
                    >
                        <Reveal delay={(i % 4) * 0.04} className="h-full">
                            <CertificationCard certification={certification} />
                        </Reveal>
                    </li>
                ))}
            </ul>
        </Section>
    )
}

function CertificationCard({ certification }: { certification: Certification }) {
    return (
        <article className="group relative flex h-full items-center gap-3 border border-line bg-white p-3.5 sm:gap-4 sm:p-4 transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-[5px_5px_0_var(--color-brand)]">
            <Badge certification={certification} />

            <div className="min-w-0 flex-1">
                <h3 className="text-sm leading-snug font-semibold text-ink transition-colors group-hover:text-brand">
                    {certification.url ? (
                        // The link covers the whole card, so anywhere on it opens the credential.
                        <a
                            href={certification.url}
                            target="_blank"
                            rel="noreferrer"
                            className="after:absolute after:inset-0"
                        >
                            {certification.name}
                        </a>
                    ) : (
                        certification.name
                    )}
                </h3>
                <p className="mt-1 text-xs text-muted">
                    {certification.issuer}
                    <span className="mx-1.5 text-faint">·</span>
                    <span className="tabular-nums">{certification.date}</span>
                </p>
            </div>

            {certification.url && (
                <span
                    aria-hidden="true"
                    className="self-start text-sm text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                >
                    ↗
                </span>
            )}
        </article>
    )
}
