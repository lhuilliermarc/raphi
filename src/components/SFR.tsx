import Title from "./Title"

const cardStyle: React.CSSProperties = { background: 'rgba(255,255,255,0.07)' }

const SFR = () => {
    return (
        <div
            className="p-10 mb-10 md:mb-32"
            id="SFR"
            style={{ background: 'rgba(0,0,0,0.15)' }}
        >
            <Title title="SFR — Mon entreprise d'accueil" />

            <div className="flex flex-col gap-8 max-w-5xl mx-auto">

                {/* Adresse + Horaires */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border border-white/10" style={cardStyle}>
                        <p className="text-accent font-bold mb-3">📍 Adresse de l'entreprise</p>
                        <p className="text-white font-semibold">SFR — Campus Sequana</p>
                        <p className="text-white/70 text-sm mt-1">16 rue du Général Alain de Boissieu</p>
                        <p className="text-white/70 text-sm">75015 Paris</p>
                    </div>
                    <div className="p-5 rounded-xl border border-white/10" style={cardStyle}>
                        <p className="text-accent font-bold mb-3">🕒 Horaires de mon service</p>
                        <p className="text-white font-semibold">Du lundi au vendredi</p>
                        <p className="text-white/70 text-sm mt-1">8h30 — 18h00</p>
                        <p className="text-white/70 text-sm">Support en continu</p>
                    </div>
                </div>

                {/* Informations Générales */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
                        Informations Générales
                    </h2>
                    <div className="rounded-xl border border-white/10 overflow-hidden" style={cardStyle}>
                        <table className="w-full text-sm">
                            <thead>
                                <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                                    <th className="text-left p-3 text-white/50 font-semibold w-1/3">Élément</th>
                                    <th className="text-left p-3 text-white/50 font-semibold">Détails</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ['Effectif', '9 500 collaborateurs en France'],
                                    ['Siège Social', 'Paris - La Défense, Tour Séquoia'],
                                    ['Clients', '27 millions de clients'],
                                    ['Secteur', 'Télécommunications (Mobile, Internet, Fixe, TV)'],
                                ].map(([key, val], i) => (
                                    <tr key={key} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.03)' }}>
                                        <td className="p-3 text-accent font-semibold">{key}</td>
                                        <td className="p-3 text-white/80">{val}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Parc Informatique */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
                        Parc Informatique
                    </h2>
                    <div className="rounded-xl border border-white/10 overflow-hidden" style={cardStyle}>
                        <table className="w-full text-sm">
                            <thead>
                                <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                                    <th className="text-left p-3 text-white/50 font-semibold w-1/3">Équipements</th>
                                    <th className="text-left p-3 text-white/50 font-semibold">Détails</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ['Postes de travail', '12 000 (PC fixes et portables)'],
                                    ['Serveurs', '850 répartis dans 4 datacenters'],
                                    ['Imprimantes réseau', '380'],
                                    ['Infrastructure réseau', '2 500 switchs, 150 routeurs, 1 800 points d\'accès WiFi'],
                                    ['Téléphones mobiles', '8 500 smartphones professionnels'],
                                    ['Stockage', '15 Pétaoctets'],
                                ].map(([key, val], i) => (
                                    <tr key={key} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.03)' }}>
                                        <td className="p-3 text-accent font-semibold">{key}</td>
                                        <td className="p-3 text-white/80">{val}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Organigramme Direction */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
                        Organigramme — Direction Générale
                    </h2>
                    <div className="p-6 rounded-xl border border-white/10 flex flex-col items-center gap-3" style={cardStyle}>
                        {/* Niveau 1 */}
                        <div className="px-5 py-3 rounded-xl text-center text-sm font-bold text-white w-full max-w-xs" style={{ background: '#1e3a8a' }}>
                            <p>Conseil d'Administration</p>
                            <p className="font-normal text-white/70 text-xs mt-1">Président : M. Patrick Drahi</p>
                        </div>
                        <div className="w-px h-5 bg-white/30" />
                        {/* Niveau 2 */}
                        <div className="px-5 py-3 rounded-xl text-center text-sm font-bold text-white w-full max-w-xs" style={{ background: '#1e40af' }}>
                            <p>Direction Générale</p>
                            <p className="font-normal text-white/70 text-xs mt-1">PDG : M. Grégory Rabuel</p>
                        </div>
                        <div className="flex items-start gap-2 w-full max-w-2xl">
                            <div className="w-1/3 h-px bg-white/30 self-start mt-5 hidden md:block" />
                            <div className="flex flex-col md:flex-row gap-3 w-full">
                                {[
                                    ['Direction Financière', 'M. Malo Corbin'],
                                    ['Direction Juridique', 'Mme Isabelle Parize'],
                                    ['Direction Stratégie', 'M. Arthur Dreyfuss'],
                                ].map(([title, name]) => (
                                    <div key={title} className="flex-1 px-3 py-3 rounded-xl text-center text-xs font-bold text-white" style={{ background: '#3b82f6' }}>
                                        <p>{title}</p>
                                        <p className="font-normal text-white/70 mt-1">{name}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="w-1/3 h-px bg-white/30 self-start mt-5 hidden md:block" />
                        </div>
                    </div>
                </section>

                {/* Organigramme Support */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
                        Organigramme — Support Client (mon équipe)
                    </h2>
                    <div className="p-6 rounded-xl border border-white/10 flex flex-col items-center gap-4" style={cardStyle}>

                        {/* ROD */}
                        <div className="px-5 py-3 rounded-xl text-center text-sm font-bold text-white w-full max-w-sm" style={{ background: 'rgba(204,26,26,0.8)' }}>
                            <p className="text-xs text-white/60 mb-1">Anthony DRAGUTIN</p>
                            <p>ROD — Responsable des Opérations Dédiés</p>
                        </div>
                        <div className="w-px h-5 bg-white/30" />

                        {/* Team Leader */}
                        <div className="px-5 py-3 rounded-xl text-center text-sm font-bold text-white w-full max-w-sm" style={{ background: 'rgba(180,20,20,0.7)' }}>
                            <p>M. Marc LHUILLIER</p>
                            <p className="font-normal text-white/70 text-xs mt-1">Team Leader — ALTICE CAMPUS</p>
                        </div>
                        <div className="w-px h-5 bg-white/30" />

                        {/* 3 équipes */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">

                            {/* SDP */}
                            <div className="p-4 rounded-xl border border-white/10 flex flex-col gap-2" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                <p className="text-accent font-bold text-sm text-center">SDP</p>
                                <p className="text-white/50 text-xs text-center">Supervision Des Postes</p>
                                <div className="border-t border-white/10 pt-2 mt-1">
                                    <p className="text-white/50 text-xs mb-1">Kiosque :</p>
                                    {['Apollon BLANCHARD', 'Mayee ROLE', 'Nicolas FIDELE'].map(n => (
                                        <p key={n} className="text-white/80 text-xs">{n}</p>
                                    ))}
                                    <p className="text-white/50 text-xs mt-2 mb-1">SDP :</p>
                                    {['Amandine BANGARD', 'Alexandre POULAIN', 'Sylvain FRANCHET', 'Stanislas AYIGBEDE'].map(n => (
                                        <p key={n} className="text-white/80 text-xs">{n}</p>
                                    ))}
                                </div>
                                <p className="text-white/40 text-xs mt-2 text-center">Lun–Ven · 8h–18h</p>
                            </div>

                            {/* HOTLINE — mis en avant */}
                            <div className="p-4 rounded-xl border border-accent/50 flex flex-col gap-2" style={{ background: 'rgba(204,26,26,0.15)' }}>
                                <p className="text-accent font-bold text-sm text-center">HOTLINE</p>
                                <p className="text-white/50 text-xs text-center">Mon équipe</p>
                                <div className="border-t border-white/10 pt-2 mt-1">
                                    <p className="text-white/50 text-xs mb-1">Techniciens :</p>
                                    {['Bruno HAGUENAUER', 'Terence DE ANDRADE', 'Raphaël LEVY', 'Augustin FOUCHOU', 'Cyril BOIBUNION'].map(n => (
                                        <p key={n} className={'text-xs ' + (n === 'Raphaël LEVY' ? 'text-accent font-bold' : 'text-white/80')}>{n}</p>
                                    ))}
                                </div>
                                <p className="text-white/40 text-xs mt-2 text-center">Lun–Ven · 8h–18h</p>
                            </div>

                            {/* SUPPORT VIP */}
                            <div className="p-4 rounded-xl border border-white/10 flex flex-col gap-2" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                <p className="text-accent font-bold text-sm text-center">SUPPORT VIP</p>
                                <div className="border-t border-white/10 pt-2 mt-1">
                                    <p className="text-white/50 text-xs mb-1">Techniciens :</p>
                                    {['Karim BAZIZ', 'Cédric CAMIER'].map(n => (
                                        <p key={n} className="text-white/80 text-xs">{n}</p>
                                    ))}
                                    <p className="text-white/50 text-xs mt-2 mb-1">Backup :</p>
                                    <p className="text-white/80 text-xs">Stanislas AYIGBEDE</p>
                                </div>
                                <p className="text-white/40 text-xs mt-2 text-center">Lun–Ven · 8h30–19h</p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Outils */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
                        Outils et Logiciels
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                            { cat: 'Système de billetterie', tools: 'GLPI' },
                            { cat: 'Outils de supervision', tools: 'Nagios, Zabbix' },
                            { cat: 'Prise en main à distance', tools: 'TeamViewer, AnyDesk' },
                            { cat: 'Suite bureautique', tools: 'Microsoft Office 365' },
                        ].map(({ cat, tools }) => (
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