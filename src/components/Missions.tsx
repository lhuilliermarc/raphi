import { AlertTriangle, AlertCircle } from 'lucide-react'
import Title from './Title'

const cardStyle: React.CSSProperties = {background:'rgba(255,255,255,0.07)'}

const missions = [
    {id:1, title:"Creer et resoudre un ticket d'incident informatique", period:"Jan - Mai 2025", duration:"Recurrent"},
    {id:2, title:"Assister un utilisateur a distance via support telephonique/chat", period:"Jan - Mai 2025", duration:"Recurrent"},
    {id:3, title:"Depanner une connexion reseau defaillante", period:"Fevrier 2025", duration:"2 heures"},
    {id:4, title:"Diagnostiquer un probleme d'acces a une application metier", period:"Mars 2025", duration:"3 heures"},
    {id:5, title:"Configurer et deployer un nouveau poste de travail", period:"Avril 2025", duration:"4 heures"},
]

const Missions = () => {
    return (
        <div className="p-10 mb-10 md:mb-32" id="Missions" style={{background:'rgba(0,0,0,0.2)'}}>
            <Title title="Mes Missions" />
            <p className="text-center text-white/60 text-sm mb-10 -mt-4">Synthese et focus detaille</p>
            <div className="flex flex-col gap-10 max-w-5xl mx-auto">
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-4 border-b border-white/20 pb-2">Tableau de synthese</h2>
                    <div className="rounded-xl border border-white/10 overflow-hidden" style={cardStyle}>
                        <table className="w-full text-sm">
                            <thead>
                                <tr style={{background:'rgba(255,255,255,0.05)'}}>
                                    <th className="text-left p-3 text-white/50 font-semibold w-10">N</th>
                                    <th className="text-left p-3 text-white/50 font-semibold">Mission</th>
                                    <th className="text-left p-3 text-white/50 font-semibold hidden md:table-cell">Periode</th>
                                    <th className="text-left p-3 text-white/50 font-semibold hidden md:table-cell">Duree</th>
                                </tr>
                            </thead>
                            <tbody>
                                {missions.map((m,i) => (
                                    <tr key={m.id} style={{background: i%2===0 ? 'transparent' : 'rgba(255,255,255,0.03)'}} className={m.id===2 ? 'border-l-2 border-accent' : ''}>
                                        <td className="p-3 text-accent font-bold">{m.id}</td>
                                        <td className="p-3 text-white/80">{m.title}</td>
                                        <td className="p-3 text-white/50 text-xs hidden md:table-cell">{m.period}</td>
                                        <td className="p-3 hidden md:table-cell">
                                            <span className="border border-white/20 text-white/60 text-xs px-2 py-1 rounded-full">{m.duration}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-4 border-b border-white/20 pb-2">Mission detaillee N2 - Assistance a distance</h2>
                    <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {[
                                {label:'Date', value:'15 mars 2025'},
                                {label:'Duree', value:'45 minutes'},
                                {label:'Entreprise cliente', value:'SOFIBAT (PME BTP, 45 salaries)'},
                                {label:"Type d'intervention", value:'Support a distance urgent'},
                            ].map(({label,value}) => (
                                <div key={label} className="p-4 rounded-xl border border-white/10 flex flex-col gap-1" style={cardStyle}>
                                    <p className="text-white/50 text-xs">{label}</p>
                                    <p className="text-white font-semibold text-sm">{value}</p>
                                </div>
                            ))}
                        </div>
                        <div className="p-5 rounded-xl border border-white/10" style={cardStyle}>
                            <p className="text-accent font-bold mb-3 text-sm uppercase tracking-wider">Situation initiale</p>
                            <p className="text-white/80 text-sm leading-relaxed">
                                Un vendredi apres-midi a 14h30, j'ai recu un appel sur la hotline de Mme Dupont, assistante administrative chez SOFIBAT. Elle m'a explique qu'elle ne parvenait plus a ouvrir ses fichiers Excel.
                            </p>
                        </div>
                        <div className="p-5 rounded-xl border border-yellow-500/30 flex flex-col gap-2" style={{background:'rgba(234,179,8,0.08)'}}>
                            <div className="flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                                <p className="text-yellow-400 font-bold text-sm">Message d'erreur</p>
                            </div>
                            <p className="text-white/90 font-mono text-sm bg-black/20 px-4 py-3 rounded-lg">
                                "Excel ne peut pas ouvrir le fichier car l'extension n'est pas valide"
                            </p>
                        </div>
                        <div className="p-5 rounded-xl border border-accent/40 flex flex-col gap-2" style={{background:'rgba(204,26,26,0.15)'}}>
                            <div className="flex items-center gap-2">
                                <AlertCircle className="w-5 h-5 text-accent" />
                                <p className="text-accent font-bold text-sm">Contexte urgent</p>
                            </div>
                            <p className="text-white/80 text-sm leading-relaxed">
                                Mme Dupont devait envoyer un devis important avant 16h00 - appel d'offres avec date limite stricte, enjeu commercial majeur.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Missions
