import { Mail, Phone, Linkedin } from 'lucide-react'

const Footer = () => {
    const year = new Date().getFullYear()
    const links = [
        {href:'#Home', label:'Accueil'},
        {href:'#About', label:'A propos'},
        {href:'#SFR', label:'SFR'},
        {href:'#Missions', label:'Missions'},
        {href:'#Veille', label:'Veille'},
        {href:'#Projects', label:'Projets'},
        {href:'#Contact', label:'Contact'},
    ]
    return (
        <footer className="p-10 mt-10 border-t border-white/10" style={{background:'rgba(0,0,0,0.4)'}}>
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col items-center md:items-start gap-1">
                    <p className="font-extrabold text-xl text-white">Raphael <span style={{color:'#e63333'}}>Levy</span></p>
                    <p className="text-white/50 text-xs">Technicien Support Informatique</p>
                    <p className="text-white/50 text-xs">BTS SIO option SISR</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Navigation</p>
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-1">
                        {links.map(({href, label}) => (
                            <a key={href} href={href} className="text-white/60 text-xs hover:text-white transition-colors">{label}</a>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col items-center md:items-end gap-3">
                    <div className="flex gap-3">
                        <a href="mailto:raphlevy55@gmail.com" className="p-2 rounded-full border border-white/20 hover:border-red-500 transition-colors" style={{background:'rgba(255,255,255,0.05)'}}>
                            <Mail className="w-4 h-4 text-white/70" />
                        </a>
                        <a href="https://www.linkedin.com/in/raphael-levy-129b88367/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/20 hover:border-red-500 transition-colors" style={{background:'rgba(255,255,255,0.05)'}}>
                            <Linkedin className="w-4 h-4 text-white/70" />
                        </a>
                        <a href="tel:0785655828" className="p-2 rounded-full border border-white/20 hover:border-red-500 transition-colors" style={{background:'rgba(255,255,255,0.05)'}}>
                            <Phone className="w-4 h-4 text-white/70" />
                        </a>
                    </div>
                    <p className="text-white/30 text-xs">Copyright {year} - Raphael Levy</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
