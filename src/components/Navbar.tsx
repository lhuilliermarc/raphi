const Navbar = () => {
    return (
        <div className="flex justify-center md:justify-between items-center p-4">
            <a href="#" className="flex items-center font-extrabold text-2xl text-white tracking-tight">
                Raphaël
                <span className="text-accent ml-2">Levy</span>
            </a>
            <ul className="hidden md:flex space-x-2">
                {[
                    { href: '#Home',        label: 'Accueil' },
                    { href: '#About',       label: 'À propos' },
                    { href: '#SFR', label: 'SFR' },
                    { href: '#Experiences', label: 'Expériences' },
                    { href: '#Projects',    label: 'Projets' },
                ].map(({ href, label }) => (
                    <li key={href}>
                        <a href={href} className="btn btn-sm btn-ghost text-white/80 hover:text-white hover:bg-white/10 border-0">
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Navbar