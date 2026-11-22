export default function Footer() {
    return (
        <footer className="bg-black text-xs text-white/60">
            <div className="container-page flex flex-col justify-between gap-3 py-7 sm:flex-row sm:items-center">
                <p>© {new Date().getFullYear()} Franz Llanes · Built with React &amp; TypeScript</p>
                <a href="#home" className="link-underline self-start hover:text-accent sm:self-auto">
                    Back to top ↑
                </a>
            </div>
        </footer>
    )
}
