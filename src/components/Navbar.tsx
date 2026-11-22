import { useEffect, useState } from 'react'
import { LuMenu, LuX } from 'react-icons/lu'

const links = [
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
    const [active, setActive] = useState('')
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        const sections = links
            .map((link) => document.querySelector(link.href))
            .filter((el): el is Element => el !== null)

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(`#${entry.target.id}`)
                })
            },
            { rootMargin: '-45% 0px -50% 0px' },
        )

        sections.forEach((section) => observer.observe(section))
        return () => observer.disconnect()
    }, [])

    return (
        <header
            className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
                scrolled || menuOpen ? 'bg-white/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-transparent'
            }`}
        >
            <nav className="container-page flex items-center justify-between gap-4 py-4">
                <a
                    href="#home"
                    className={`font-display text-2xl font-extrabold tracking-tight transition-colors ${
                        scrolled || menuOpen ? 'text-brand' : 'text-accent'
                    }`}
                >
                    franz<span className={scrolled || menuOpen ? 'text-accent-deep' : 'text-white'}>.</span>
                </a>

                {/* Pill of links from sm up. */}
                <ul
                    className={`hidden items-center gap-1 rounded-full p-1 text-sm transition-colors sm:flex ${
                        scrolled ? 'bg-brand-soft' : 'bg-white/10 ring-1 ring-white/15 backdrop-blur'
                    }`}
                >
                    {links.map((link) => {
                        const isActive = active === link.href
                        return (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    aria-current={isActive ? 'true' : undefined}
                                    className={`block rounded-full px-4 py-1.5 font-medium transition-colors ${
                                        isActive
                                            ? 'bg-accent text-ink'
                                            : scrolled
                                              ? 'text-brand hover:bg-white'
                                              : 'text-white/85 hover:text-white'
                                    }`}
                                >
                                    {link.label}
                                </a>
                            </li>
                        )
                    })}
                </ul>

                {/* Menu button on phones, where four links don't fit beside the logo. */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    className={`flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors sm:hidden ${
                        scrolled || menuOpen ? 'bg-brand-soft text-brand' : 'bg-white/10 text-white ring-1 ring-white/15'
                    }`}
                >
                    {menuOpen ? <LuX className="size-5" /> : <LuMenu className="size-5" />}
                </button>
            </nav>

            {menuOpen && (
                <ul id="mobile-menu" className="container-page space-y-1 border-t border-line bg-white pt-2 pb-4 shadow-lg sm:hidden">
                    {links.map((link) => {
                        const isActive = active === link.href
                        return (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    aria-current={isActive ? 'true' : undefined}
                                    className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                                        isActive ? 'bg-accent text-ink' : 'text-ink hover:bg-brand-soft hover:text-brand'
                                    }`}
                                >
                                    {link.label}
                                </a>
                            </li>
                        )
                    })}
                </ul>
            )}
        </header>
    )
}
