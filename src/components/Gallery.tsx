import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { affordahomesTabs, gallery, type GalleryItem, type GallerySection } from '../data/gallery'
import Reveal from './Reveal'
import Section from './Section'

const otherProjects = gallery.filter((item) => item.section === 'other')

export default function Gallery() {
    const [tab, setTab] = useState<GallerySection>(affordahomesTabs[0].id)
    // The lightbox steps through the list it was opened from.
    const [open, setOpen] = useState<{ list: GalleryItem[]; index: number } | null>(null)

    const tabItems = gallery.filter((item) => item.section === tab)
    const items = open?.list ?? []
    const index = open?.index ?? null
    const selected = open ? open.list[open.index] : null

    const close = useCallback(() => setOpen(null), [])
    const step = useCallback(
        (dir: 1 | -1) =>
            setOpen((o) =>
                o === null ? o : { ...o, index: (o.index + dir + o.list.length) % o.list.length },
            ),
        [],
    )

    useEffect(() => {
        if (index === null) return

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') close()
            if (event.key === 'ArrowRight') step(1)
            if (event.key === 'ArrowLeft') step(-1)
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', onKey)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', onKey)
        }
    }, [index, close, step])

    return (
        <Section
            id="gallery"
            index="03"
            label="Gallery"
            title="A closer look"
            intro="Screenshots from the projects above: code, tooling, deployment and the finished product."
        >
            <div className="space-y-20">
                <div>
                    <GroupLabel>Affordahomes</GroupLabel>

                    <div
                        role="tablist"
                        aria-label="Affordahomes screenshots"
                        className="mb-10 flex flex-wrap gap-x-6 gap-y-2 border-b border-line"
                    >
                        {affordahomesTabs.map(({ id, label }) => {
                            const active = id === tab
                            return (
                                <button
                                    key={id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setTab(id)}
                                    className={`-mb-px cursor-pointer border-b-2 pb-3 text-sm font-semibold transition-colors ${
                                        active
                                            ? 'border-brand text-brand'
                                            : 'border-transparent text-faint hover:text-ink'
                                    }`}
                                >
                                    {label}
                                </button>
                            )
                        })}
                    </div>

                    <GalleryCarousel
                        key={tab}
                        items={tabItems}
                        onOpen={(i) => setOpen({ list: tabItems, index: i })}
                    />
                </div>

                <div>
                    <GroupLabel>Other projects</GroupLabel>
                    <GalleryGrid
                        items={otherProjects}
                        onOpen={(i) => setOpen({ list: otherProjects, index: i })}
                    />
                </div>
            </div>

            <AnimatePresence>
                {selected && (
                    <motion.div
                        key="lightbox"
                        className="fixed inset-0 z-50 flex items-center justify-center bg-night/95 p-4 backdrop-blur-sm sm:p-10"
                        role="presentation"
                        onClick={close}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        <div
                            role="dialog"
                            aria-modal="true"
                            aria-label={`${selected.title} image preview`}
                            className="relative w-full max-w-5xl"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="mb-3 flex items-center justify-between text-xs text-white/60">
                                <span className="tabular-nums">
                                    {String((index ?? 0) + 1).padStart(2, '0')} /{' '}
                                    {String(items.length).padStart(2, '0')}
                                </span>
                                <button
                                    type="button"
                                    onClick={close}
                                    className="cursor-pointer transition-colors hover:text-white"
                                    aria-label="Close image preview"
                                    autoFocus
                                >
                                    Close ✕
                                </button>
                            </div>

                            <motion.img
                                key={selected.id}
                                src={selected.image}
                                alt={`${selected.title} enlarged screenshot`}
                                className="max-h-[78vh] w-full object-contain"
                                initial={{ opacity: 0, scale: 0.985 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                            />

                            <div className="mt-4 flex items-center justify-between gap-4 text-sm text-white/80">
                                <button
                                    type="button"
                                    onClick={() => step(-1)}
                                    className="cursor-pointer px-2 py-1 transition-colors hover:text-white"
                                    aria-label="Previous image"
                                >
                                    ←
                                </button>
                                <div className="text-center">
                                    <p className="text-white">{selected.title}</p>
                                    <p className="mt-0.5 text-xs text-white/50">
                                        {selected.category}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => step(1)}
                                    className="cursor-pointer px-2 py-1 transition-colors hover:text-white"
                                    aria-label="Next image"
                                >
                                    →
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </Section>
    )
}

function GroupLabel({ children }: { children: string }) {
    return (
        <h3 className="mb-6 flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
            <span className="size-2.5 rotate-45 bg-accent ring-1 ring-brand" />
            <span>{children}</span>
        </h3>
    )
}

type GalleryListProps = {
    items: GalleryItem[]
    onOpen: (index: number) => void
}

function GalleryGrid({ items, onOpen }: GalleryListProps) {
    return (
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
            {items.map((item, i) => (
                <Reveal key={item.id} delay={(i % 2) * 0.08}>
                    <GalleryCard item={item} index={i} onOpen={onOpen} />
                </Reveal>
            ))}
        </div>
    )
}

/** Horizontal, swipeable strip of cards: one per view on phones, two on wider screens. */
function GalleryCarousel({ items, onOpen }: GalleryListProps) {
    const trackRef = useRef<HTMLDivElement>(null)

    /** Width of one slide plus the gap after it, read live because both scale with the root font size. */
    const slideStep = (track: HTMLDivElement) => {
        const slide = track.firstElementChild as HTMLElement | null
        if (!slide) return track.clientWidth
        return slide.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0)
    }
    const [current, setCurrent] = useState(0)
    const [atStart, setAtStart] = useState(true)
    const [atEnd, setAtEnd] = useState(items.length <= 1)

    const sync = useCallback(() => {
        const track = trackRef.current
        if (!track) return
        const slideWidth = slideStep(track)
        const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2
        // Once scrolled to the end, the last slide is in view even when two are showing.
        setCurrent(end ? items.length - 1 : Math.round(track.scrollLeft / slideWidth))
        setAtStart(track.scrollLeft <= 2)
        setAtEnd(end)
    }, [items.length])

    useEffect(() => {
        sync()
        window.addEventListener('resize', sync)
        return () => window.removeEventListener('resize', sync)
    }, [sync])

    const go = (dir: 1 | -1) => {
        const track = trackRef.current
        if (!track) return
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        track.scrollBy({ left: dir * slideStep(track), behavior: reduceMotion ? 'auto' : 'smooth' })
    }

    const progress = ((current + 1) / items.length) * 100

    return (
        <Reveal>
            <div
                ref={trackRef}
                onScroll={sync}
                role="region"
                aria-roledescription="carousel"
                aria-label="Affordahomes screenshots"
                className="-mr-2 flex snap-x snap-mandatory gap-6 overflow-x-auto pr-2 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {items.map((item, i) => (
                    <div
                        key={item.id}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${i + 1} of ${items.length}`}
                        className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)]"
                    >
                        <GalleryCard item={item} index={i} onOpen={onOpen} />
                    </div>
                ))}
            </div>

            <div className="mt-8 flex items-center gap-5">
                <span className="text-xs font-semibold tabular-nums text-ink">
                    {String(current + 1).padStart(2, '0')}
                    <span className="text-faint"> / {String(items.length).padStart(2, '0')}</span>
                </span>

                <div className="h-0.5 flex-1 bg-line">
                    <div
                        className="h-full bg-brand transition-[width] duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <div className="flex gap-2">
                    <CarouselButton label="Previous screenshots" disabled={atStart} onClick={() => go(-1)}>
                        ←
                    </CarouselButton>
                    <CarouselButton label="Next screenshots" disabled={atEnd} onClick={() => go(1)}>
                        →
                    </CarouselButton>
                </div>
            </div>
        </Reveal>
    )
}

type CarouselButtonProps = {
    label: string
    disabled: boolean
    onClick: () => void
    children: string
}

function CarouselButton({ label, disabled, onClick, children }: CarouselButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            aria-label={label}
            className="flex size-11 cursor-pointer items-center justify-center border border-line bg-white text-lg text-ink transition hover:border-brand hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line disabled:hover:bg-white disabled:hover:text-ink"
        >
            {children}
        </button>
    )
}

type GalleryCardProps = {
    item: GalleryItem
    index: number
    onOpen: (index: number) => void
}

function GalleryCard({ item, index, onOpen }: GalleryCardProps) {
    return (
        <button
            type="button"
            onClick={() => onOpen(index)}
            className="group block w-full cursor-zoom-in text-left"
            aria-label={`View ${item.title} screenshot`}
        >
            <div className="aspect-[16/9] overflow-hidden bg-stone ring-1 ring-line ring-inset transition-shadow group-hover:shadow-[6px_6px_0_var(--color-accent)]">
                <img
                    src={item.image}
                    alt={`${item.title} project screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-left-top transition duration-700 ease-out group-hover:scale-[1.03]"
                />
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-3">
                <div>
                    <h4 className="text-[0.9375rem] font-semibold transition-colors group-hover:text-brand">
                        {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-faint">{item.category}</p>
                </div>
                <span className="text-xs tabular-nums text-faint">
                    {String(index + 1).padStart(2, '0')}
                </span>
            </div>
        </button>
    )
}
