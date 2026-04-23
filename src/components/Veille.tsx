import { Shield, Cloud, Bot, Wifi, Monitor, Ticket, Globe, Lock, Video, Mail, BookOpen } from 'lucide-react'
import Title from './Title'

const cardStyle: React.CSSProperties = {background:'rgba(255,255,255,0.07)'}

const sujets = [
    {cat:'Cybersecurite', detail:'Phishing, ransomware, ZTNA, MFA', icon: Shield},
    {cat:'Cloud', detail:'Microsoft 365, Azure, sauvegarde', icon: Cloud},
    {cat:'IA generative', detail:"Outils d'aide au support (chatbots, copilotes)", icon: Bot},
    {cat:'Reseaux', detail:'WiFi 6/7, 5G, SD-WAN', icon: Wifi},
    {cat:'Systemes', detail:'Windows 11, deploiement Intune', icon: Monitor},
    {cat:'Outils ITSM', detail:'Evolutions GLPI, ServiceNow', icon: Ticket},
]

const sources = [
    {num:1, label:'Sites specialises', detail:'ZDNet, Le Monde Informatique, Numerama, Clubic', icon: Globe},
    {num:2, label:'Cybersecurite', detail:'ANSSI, CERT-FR, Bleeping Computer', icon: Lock},
    {num:3, label:'Videos / chaines', detail:'Cocadmin, Micode, Underscore_', icon: Video},
    {num:4, label:'Newsletters', detail:'Abonnements hebdomadaires (securite, cloud, reseaux)', icon: Mail},
    {num:5, label:'Methode', detail:'Lecture quotidienne 15-30 min, fiches de synthese mensuelles', icon: BookOpen},
]

const Veille = () => {
    return (
        <div className="p-10 mb-10 md:mb-32" id="Veille" style={{background:'rgba(0,0,0,0.25)'}}>
            <Title title="Veille Technologique" />
            <p className="text-center text-white/60 text-sm mb-10 -mt-4">Sujets que je suis et sources que j'utilise</p>
            <div className="flex flex-col gap-10 max-w-5xl mx-auto">
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-4 border-b border-white/20 pb-2">Sujets suivis</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {sujets.map(({cat, detail, icon: Icon}) => (
                            <div key={cat} className="p-5 rounded-xl border border-white/10 flex flex-col gap-2" style={cardStyle}>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg" style={{background:'rgba(204,26,26,0.2)'}}>
                                        <Icon className="w-5 h-5 text-accent" />
                                    </div>
                                    <p className="text-accent font-bold">{cat}</p>
                                </div>
                                <p className="text-white/60 text-sm">{detail}</p>
                            </div>
                        ))}
                    </div>
                </section>
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-4 border-b border-white/20 pb-2">Sources et methodes</h2>
                    <div className="flex flex-col gap-3">
                        {sources.map(({num, label, detail, icon: Icon}) => (
                            <div key={num} className="flex items-start gap-4 p-4 rounded-xl border border-white/10" style={cardStyle}>
                                <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white" style={{background:'#cc1a1a'}}>
                                    {num}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Icon className="w-4 h-4 text-accent" />
                                        <p className="text-white font-semibold text-sm">{label}</p>
                                    </div>
                                    <p className="text-white/60 text-sm">{detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Veille
