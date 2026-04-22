import { useEffect, useState } from 'react'
import { ArrowUp, Menu, X } from 'lucide-react'

const links = [
    {href:'#Home', label:'Accueil'},
    {href:'#About', label:'A propos'},
    {href:'#SFR', label:'SFR'},
    {href:'#Missions', label:'Missions'},
    {href:'#Veille', label:'Veille'},
    {href:'#Projects', label:'Projets'},
    {href:'#Contact', label:'Contact'},
]

const Navbar = () => {
    const [visible, setVisible] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 300)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const scrollTop = () => window.scrollTo({top:0, behavior:'smooth'})
    const closeMenu = () => setMenuOpen(false)

    return (
        <>
            <div className="flex justify-between items-center p-4">
                <a href="#" className="font-extrabold text-2xl text-white tracking-tight">
                    Raphael <span style={{color:'#e63333'}}>Levy</span>
                </a>
                <ul className="hidden md:flex space-x-2">
                    {links.map(({href, label}) => (
                        <li key={href}>
                            <a href={href} className="btn btn-sm btn-ghost text-white/80 hover:text-white hover:bg-white/10 border-0">{label}</a>
                        </li>
                    ))}
                </ul>
                <button className="md:hidden p-2 text-white" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {menuOpen && (
                <div className="md:hidden fixed inset-0 z-40 flex flex-col" style={{background:'rgba(30,0,0,0.97)'}}>
                    <div className="flex justify-between items-center p-4 border-b border-white/10">
                        <span className="font-extrabold text-xl text-white">Raphael <span style={{color:'#e63333'}}>Levy</span></span>
                        <button onClick={closeMenu} className="text-white p-2">
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                    <nav className="flex flex-col items-center justify-center flex-1 gap-6">
                        {links.map(({href, label}) => (
                            <a key={href} href={href} onClick={closeMenu} className="text-2xl font-bold text-white/80 hover:text-white transition-colors">
                                {label}
                            </a>
                        ))}
                    </nav>
                    <div className="p-6 flex justify-center gap-6 border-t border-white/10">
                        <a href="mailto:raphlevy55@gmail.com" className="text-white/50 text-sm hover:text-white">raphlevy55@gmail.com</a>
                        <a href="tel:0785655828" className="text-white/50 text-sm hover:text-white">07 85 65 58 28</a>
                    </div>
                </div>
            )}

            <button
                onClick={scrollTop}
                className="fixed bottom-6 right-6 z-50 p-3 rounded-full text-white transition-all duration-300"
                style={{
                    background:'#cc1a1a',
                    boxShadow:'0 4px 20px rgba(180,0,0,0.5)',
                    opacity: visible ? 1 : 0,
                    pointerEvents: visible ? 'auto' : 'none',
                    transform: visible ? 'translateY(0)' : 'translateY(20px)',
                }}
            >
                <ArrowUp className="w-5 h-5" />
            </button>
        </>
    )
}

export default Navbar
