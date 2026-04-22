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
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </a>
                        <a href="https://www.linkedin.com/in/raphael-levy-129b88367/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/20 hover:border-red-500 transition-colors" style={{background:'rgba(255,255,255,0.05)'}}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white/70" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                            </svg>
                        </a>
                        <a href="tel:0785655828" className="p-2 rounded-full border border-white/20 hover:border-red-500 transition-colors" style={{background:'rgba(255,255,255,0.05)'}}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </a>
                    </div>
                    <p className="text-white/30 text-xs">Copyright {year} - Raphael Levy</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
