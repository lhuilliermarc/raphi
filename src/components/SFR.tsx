import { MapPin, Clock } from 'lucide-react'
import Title from './Title'

const cardStyle: React.CSSProperties = {background:'rgba(255,255,255,0.07)'}

const sitesSDP = [
    {ville:'Aix Le Sulky', technicien:'Alexandre RIVIERE', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Bordeaux', technicien:'Yannick VALLOIR', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Champs sur Marne', technicien:'Aadil SALIHI', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Chartres', technicien:'Warren MAUBAILLY', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Courbevoie', technicien:'Yannis AYADI', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Isneauville', technicien:'Nicolas STERLE', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Les Ulis', technicien:'Carl HANNEQUIN', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Lille', technicien:'Dimitri MONIER', horaires:'Semaine A : Mercredi, jeudi, vendredi | Semaine B : Mercredi, vendredi 9h-17h'},
    {ville:'Lyon Bron', technicien:'Fardy ALOA', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Lyon Saint-Priest', technicien:'Patrice MAZILLE', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Nantes', technicien:'Titouan GRAVOUILLE', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Rennes', techniciens:['Bernard OLERON','Cyril BOISBUNON'], horaires:'Les mercredi et vendredi de 14h a 17h'},
    {ville:'Toulouse', technicien:'Laid ZAITI', horaires:'Du lundi au vendredi 9h-17h'},
    {ville:'Velizy', technicien:'Amann BANGARD', horaires:'Mercredi 9h-17h'},
]

const SFR = () => {
    return (
        <div className="p-10 mb-10 md:mb-32" id="SFR" style={{background:'rgba(0,0,0,0.15)'}}>
            <Title title="SFR - Mon entreprise d'accueil" />
            <div className="flex flex-col gap-8 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border border-white/10" style={cardStyle}>
                        <div className="flex items-start gap-3 mb-3">
                            <div className="p-2 rounded-lg" style={{background:'rgba(204,26,26,0.2)'}}>
                                <MapPin className="w-5 h-5 text-accent" />
                            </div>
                            <p className="text-accent font-bold pt-1">Adresse de l'entreprise</p>
                        </div>
                        <p className="text-white font-semibold">SFR - Campus Sequana</p>
                        <p className="text-white/70 text-sm mt-1">16 rue du General Alain de Boissieu</p>
                        <p className="text-white/70 text-sm">75015 Paris</p>
                    </div>
                    <div className="p-5 rounded-xl border border-white/10" style={cardStyle}>
                        <div className="flex items-start gap-3 mb-3">
                            <div className="p-2 rounded-lg" style={{background:'rgba(204,26,26,0.2)'}}>
                                <Clock className="w-5 h-5 text-accent" />
                            </div>
                            <p className="text-accent font-bold pt-1">Horaires de mon service</p>
                        </div>
                        <p className="text-white font-semibold">Du lundi au vendredi</p>
                        <p className="text-white/70 text-sm mt-1">8h30 - 18h00</p>
                        <p className="text-white/70 text-sm">Support en continu</p>
                    </div>
                </div>

                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">Informations Generales</h2>
                    <div className="rounded-xl border border-white/10 overflow-hidden" style={cardStyle}>
                        <table className="w-full text-sm">
                            <thead>
                                <tr style={{background:'rgba(255,255,255,0.05)'}}>
                                    <th className="text-left p-3 text-white/50 font-semibold w-1/3">Element</th>
                                    <th className="text-left p-3 text-white/50 font-semibold">Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ['Effectif','9 500 collaborateurs en France'],
                                    ['Siege Social','Paris - La Defense, Tour Sequoia'],
                                    ['Clients','27 millions de clients'],
                                    ['Secteur','Telecommunications (Mobile, Internet, Fixe, TV)'],
                                ].map(([key,val],i) => (
                                    <tr key={key} style={{background: i%2===0 ? 'transparent' : 'rgba(255,255,255,0.03)'}}>
                                        <td className="p-3 text-accent font-semibold">{key}</td>
                                        <td className="p-3 text-white/80">{val}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">Parc Informatique</h2>
                    <div className="rounded-xl border border-white/10 overflow-hidden" style={cardStyle}>
                        <table className="w-full text-sm">
                            <thead>
                                <tr style={{background:'rgba(255,255,255,0.05)'}}>
                                    <th className="text-left p-3 text-white/50 font-semibold w-1/3">Equipements</th>
                                    <th className="text-left p-3 text-white/50 font-semibold">Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ['Postes de travail','12 000 (PC fixes et portables)'],
                                    ['Serveurs','850 repartis dans 4 datacenters'],
                                    ['Imprimantes reseau','380'],
                                    ['Infrastructure reseau','2 500 switchs, 150 routeurs, 1 800 points acces WiFi'],
                                    ['Telephones mobiles','8 500 smartphones professionnels'],
                                    ['Stockage','15 Petaoctets'],
                                ].map(([key,val],i) => (
                                    <tr key={key} style={{background: i%2===0 ? 'transparent' : 'rgba(255,255,255,0.03)'}}>
                                        <td className="p-3 text-accent font-semibold">{key}</td>
                                        <td className="p-3 text-white/80">{val}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">Organigramme - Direction Generale</h2>
                    <div className="p-6 rounded-xl border border-white/10 flex flex-col items-center gap-3" style={cardStyle}>
                        <div className="px-5 py-3 rounded-xl text-center text-sm font-bold text-white w-full max-w-xs" style={{background:'#1e3a8a'}}>
                            <p>Conseil d'Administration</p>
                            <p className="font-normal text-white/70 text-xs mt-1">President : M. Patrick Drahi</p>
                        </div>
                        <div className="w-px h-5 bg-white/30" />
                        <div className="px-5 py-3 rounded-xl text-center text-sm font-bold text-white w-full max-w-xs" style={{background:'#1e40af'}}>
                            <p>Direction Generale</p>
                            <p className="font-normal text-white/70 text-xs mt-1">PDG : M. Gregory Rabuel</p>
                        </div>
                        <div className="flex flex-col md:flex-row gap-3 w-full max-w-2xl">
                            {[
                                ['Direction Financiere','M. Malo Corbin'],
                                ['Direction Juridique','Mme Isabelle Parize'],
                                ['Direction Strategie','M. Arthur Dreyfuss'],
                            ].map(([title,name]) => (
                                <div key={title} className="flex-1 px-3 py-3 rounded-xl text-center text-xs font-bold text-white" style={{background:'#3b82f6'}}>
                                    <p>{title}</p>
                                    <p className="font-normal text-white/70 mt-1">{name}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">Organigramme - Support Bureautique (mon equipe)</h2>
                    <div className="p-6 rounded-xl border border-white/10 flex flex-col items-center gap-4" style={cardStyle}>

                        <div className="px-5 py-3 rounded-xl text-center text-sm font-bold text-white w-full max-w-sm" style={{background:'rgba(204,26,26,0.8)'}}>
                            <p className="text-xs text-white/60 mb-1">Anthony DRAGUTIN</p>
                            <p>ROD - Responsable des Operations Dedies</p>
                        </div>
                        <div className="w-px h-5 bg-white/30" />

                        <div className="flex flex-col md:flex-row gap-4 w-full justify-center">

                            <div className="flex flex-col items-center gap-3 flex-1">
                                <div className="w-full px-5 py-3 rounded-xl text-center text-sm font-bold text-white" style={{background:'rgba(180,20,20,0.7)'}}>
                                    <p>M. Marc LHUILLIER</p>
                                    <p className="font-normal text-white/70 text-xs mt-1">Team Leader - ALTICE CAMPUS</p>
                                </div>
                                <div className="w-px h-4 bg-white/30" />
                                <div className="grid grid-cols-1 gap-3 w-full">
                                    <div className="p-4 rounded-xl border border-white/10 flex flex-col gap-2" style={{background:'rgba(255,255,255,0.05)'}}>
                                        <p className="text-accent font-bold text-sm text-center">SDP</p>
                                        <div className="border-t border-white/10 pt-2 mt-1">
                                            <p className="text-white/50 text-xs mb-1">Kiosque :</p>
                                            {['Apoléon BLANCHARD','Mayela BOIX'].map(n => (
                                                <p key={n} className="text-white/80 text-xs">{n}</p>
                                            ))}
                                            <p className="text-white/50 text-xs mt-2 mb-1">SDP :</p>
                                            {['Amann BANGARD','Alexandre POULAIN','Sylvain FRANCHET','Stanislas AYIGBEDE'].map(n => (
                                                <p key={n} className="text-white/80 text-xs">{n}</p>
                                            ))}
                                        </div>
                                        <p className="text-white/40 text-xs mt-2 text-center">Du lundi au vendredi - 9h-18h</p>
                                    </div>
                                    <div className="p-4 rounded-xl border border-accent/50 flex flex-col gap-2" style={{background:'rgba(204,26,26,0.15)'}}>
                                        <p className="text-accent font-bold text-sm text-center">HOTLINE</p>
                                        <p className="text-white/50 text-xs text-center">Mon equipe</p>
                                        <div className="border-t border-white/10 pt-2 mt-1">
                                            <p className="text-white/50 text-xs mb-1">Techniciens :</p>
                                            {['Bruno HAGUENAUER','Terence DE ANDRADE','Raphael LEVY','Augustin FOUTCHOU','Cyril BOISBUNON'].map(n => (
                                                <p key={n} className={n==='Raphael LEVY' ? 'text-accent font-bold text-xs' : 'text-white/80 text-xs'}>{n}</p>
                                            ))}
                                        </div>
                                        <p className="text-white/40 text-xs mt-2 text-center">Du lundi au vendredi - 9h-18h</p>
                                    </div>
                                    <div className="p-4 rounded-xl border border-white/10 flex flex-col gap-2" style={{background:'rgba(255,255,255,0.05)'}}>
                                        <p className="text-accent font-bold text-sm text-center">Support VIP</p>
                                        <div className="border-t border-white/10 pt-2 mt-1">
                                            <p className="text-white/50 text-xs mb-1">Techniciens :</p>
                                            {['Karim BAZIZ','Cedric CAMIER'].map(n => (
                                                <p key={n} className="text-white/80 text-xs">{n}</p>
                                            ))}
                                            <p className="text-white/50 text-xs mt-2 mb-1">Backup :</p>
                                            <p className="text-white/80 text-xs">Stanislas AYIGBEDE</p>
                                        </div>
                                        <p className="text-white/40 text-xs mt-2 text-center">Du lundi au vendredi - 8h30-19h</p>
                                    </div>
                                </div>
                            </div>

                            <div className="hidden md:block w-px bg-white/10" />

                            <div className="flex flex-col items-center gap-3 flex-1">
                                <div className="w-full px-5 py-3 rounded-xl text-center text-sm font-bold text-white" style={{background:'rgba(180,20,20,0.7)'}}>
                                    <p>Mme Fatima ALI</p>
                                    <p className="font-normal text-white/70 text-xs mt-1">Team Leader</p>
                                </div>
                                <div className="w-px h-4 bg-white/30" />
                                <div className="grid grid-cols-1 gap-3 w-full">

                                    <div className="p-4 rounded-xl border border-white/10 flex flex-col gap-2" style={{background:'rgba(255,255,255,0.05)'}}>
                                        <p className="text-accent font-bold text-sm text-center">SDP Hors Campus</p>
                                        <p className="text-white/50 text-xs text-center mb-2">Coordinateur : Yannick VALLOIR</p>
                                        <div className="grid grid-cols-2 gap-2">
                                            {sitesSDP.map(site => (
                                                <div key={site.ville} className="p-2 rounded-lg border border-white/10" style={{background:'rgba(255,255,255,0.04)'}}>
                                                    <p className="text-accent font-bold text-xs">{site.ville}</p>
                                                    <p className="text-white/60 text-xs mt-1">
                                                        {site.techniciens ? site.techniciens.join(', ') : site.technicien}
                                                    </p>
                                                    <p className="text-white/40 text-xs mt-1">{site.horaires}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-xl border border-white/10 flex flex-col gap-2" style={{background:'rgba(255,255,255,0.05)'}}>
                                        <p className="text-accent font-bold text-sm text-center">Logistique</p>
                                        <div className="border-t border-white/10 pt-2 mt-1">
                                            <p className="text-white/50 text-xs mb-2">Logisticien :</p>
                                            {['Mahamadou MAGASSA','Fabrice HOARAU','Tony CITADELLE','Mohamed KOURDOURLI'].map(n => (
                                                <p key={n} className="text-white/80 text-xs">{n}</p>
                                            ))}
                                        </div>
                                        <p className="text-white/40 text-xs mt-2 text-center">Du lundi au vendredi - Sur la plage horaire 9h-17h</p>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">Outils et Logiciels</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                            {cat:'Systeme de billetterie', tools:'GLPI'},
                            {cat:'Outils de supervision', tools:'Nagios, Zabbix'},
                            {cat:'Prise en main a distance', tools:'TeamViewer, AnyDesk'},
                            {cat:'Suite bureautique', tools:'Microsoft Office 365'},
                        ].map(({cat,tools}) => (
                            <div key={cat} className="p-4 rounded-xl border border-white/10 flex justify-between items-center" style={cardStyle}>
                                <p className="text-white/60 text-sm">{cat}</p>
                                <p className="text-accent font-bold text-sm">{tools}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}

export default SFR
