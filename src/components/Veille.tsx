import Title from "./Title"

const cardStyle: React.CSSProperties = { background: 'rgba(255,255,255,0.07)' }

const sujets = [
    { cat: 'Cybersécurité', detail: 'Phishing, ransomware, ZTNA, MFA', icon: '🔐' },
    { cat: 'Cloud', detail: 'Microsoft 365, Azure, sauvegarde', icon: '☁️' },
    { cat: 'IA générative', detail: "Outils d'aide au support (chatbots, copilotes)", icon: '🤖' },
    { cat: 'Réseaux', detail: 'WiFi 6/7, 5G, SD-WAN', icon: '📡' },
    { cat: 'Systèmes', detail: 'Windows 11, déploiement Intune', icon: '🖥️' },
    { cat: 'Outils ITSM', detail: 'Évolutions GLPI, ServiceNow', icon: '🎫' },
]

const sources = [
    { num: 1, label: 'Sites spécialisés', detail: 'ZDNet, Le Monde Informatique, Numerama, Clubic' },
    { num: 2, label: 'Cybersécurité', detail: 'ANSSI, CERT-FR, Bleeping Computer' },
    { num: 3, label: 'Vidéos / chaînes', detail: 'Cocadmin, Micode, Underscore_' },
    { num: 4, label: 'Newsletters', detail: 'Abonnements hebdomadaires (sécurité, cloud, réseaux)' },
    { num: 5, label: 'Méthode', detail: 'Lecture quotidienne 15-30 min, fiches de synthèse mensuelles' },
]

const Veille = () => {
    return (
        <div
            className="p-10 mb-10 md:mb-32"
            id="Veille"
            style={{ background: 'rgba(0,0,0,0.25)' }}
        >
            <Title title="Veille Technologique" />
            <p className="text-center text-white/60 text-sm mb-10 -mt-4">Sujets que je suis et sources que j'utilise</p>

            <div className="flex flex-col gap-10 max-w-5xl mx-auto">

                {/* Sujets suivis */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-4 border-b border-white/20 pb-2">
                        Sujets suivis
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {sujets.map(({ cat, detail, icon }) => (
                            <div key={cat} className="p-5 rounded-xl border border-white/10 flex flex-col gap-2" style={cardStyle}>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{icon}</span>
                                    <p className="text-accent font-bold">{cat}</p>
                                </div>
                                <p className="text-white/60 text-sm">{detail}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Sources et méthodes */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-4 border-b border-white/20 pb-2">
                        Sources et méthodes
                    </h2>
                    <div className="flex flex-col gap-3">
                        {sources.map(({ num, label, detail }) => (
                            <div key={num} className="flex items-start gap-4 p-4 rounded-xl border border-white/10" style={cardStyle}>
                                <div
                                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white"
                                    style={{ background: '#cc1a1a' }}
                                >
                                    {num}
                                </div>
                                <div>
                                    <p className="text-white font-semibold text-sm">{label}</p>
                                    <p className="text-white/60 text-sm mt-0.5">{detail}</p>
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