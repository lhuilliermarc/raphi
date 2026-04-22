import Title from "./Title"

const About = () => {
    return (
        <div
            className="p-10 mb-10 md:mb-32"
            id="About"
            style={{ background: 'rgba(0,0,0,0.25)' }}
        >
            <Title title="À propos" />

            <div className="flex flex-col gap-6 max-w-4xl mx-auto">

                {/* Formation */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
                        Formation
                    </h2>
                    <div className="flex flex-col gap-4">
                        <div className="p-4 rounded-xl border border-white/10" style={{ background: 'rgba(255,255,255,0.07)' }}>
                            <p className="font-bold text-white">BTS Services Informatiques aux Organisations (SIO)</p>
                            <ul className="mt-2 ml-4 space-y-1 text-sm text-white/70 list-disc">
                                <li>Option SISR (Solutions d'Infrastructure, Systèmes et Réseaux)</li>
                                <li>En cours</li>
                            </ul>
                        </div>
                        <div className="p-4 rounded-xl border border-white/10" style={{ background: 'rgba(255,255,255,0.07)' }}>
                            <p className="font-bold text-white">Baccalauréat STMG</p>
                            <ul className="mt-2 ml-4 space-y-1 text-sm text-white/70 list-disc">
                                <li>Sciences et Technologies du Management et de la Gestion</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Compétences Techniques */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
                        Compétences Techniques
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                            { cat: 'Systèmes & Infrastructure', items: ['Windows (10, 11, Server)'] },
                            { cat: 'Outils de Support', items: ['MYPC, AnyDesk, Assistance Rapide, TeamViewer'] },
                            { cat: 'Réseau & Connectivité', items: ['Diagnostic réseau, configuration routeurs/switchs, VPN'] },
                            { cat: 'Sécurité', items: ['Gestion des accès, principes de sécurité Windows'] },
                            { cat: 'Matériel', items: ['Dépannage PC/périphériques, installation/configuration'] },
                            { cat: 'Scripting', items: ['Python, Invite de commande, automatisation de tâches'] },
                        ].map(({ cat, items }) => (
                            <div key={cat} className="p-3 rounded-xl border border-white/10" style={{ background: 'rgba(255,255,255,0.07)' }}>
                                <p className="text-accent font-bold text-sm mb-1">{cat}</p>
                                {items.map(item => (
                                    <p key={item} className="text-white/70 text-sm">{item}</p>
                                ))}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Compétences Relationnelles */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
                        Compétences Relationnelles
                    </h2>
                    <div className="p-4 rounded-xl border border-white/10" style={{ background: 'rgba(255,255,255,0.07)' }}>
                        <div className="flex flex-wrap gap-2">
                            {[
                                'Communication claire et empathique',
                                'Écoute active et reformulation',
                                'Gestion du stress et des situations urgentes',
                                'Pédagogie et formation utilisateur',
                                'Travail en équipe',
                                'Orientation client',
                            ].map(skill => (
                                <span key={skill} className="border border-accent/50 text-white/80 text-xs px-3 py-1 rounded-full">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Langues */}
                <section>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-3 border-b border-white/20 pb-2">
                        Langues
                    </h2>
                    <div className="flex gap-3">
                        {[
                            { lang: 'Français', level: 'Langue maternelle', pct: 100 },
                            { lang: 'Anglais', level: 'Niveau B1', pct: 55 },
                        ].map(({ lang, level, pct }) => (
                            <div key={lang} className="flex-1 p-4 rounded-xl border border-white/10" style={{ background: 'rgba(255,255,255,0.07)' }}>
                                <p className="font-bold text-white mb-1">{lang}</p>
                                <p className="text-white/60 text-xs mb-2">{level}</p>
                                <div className="w-full h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }}>
                                    <div className="h-1.5 rounded-full bg-accent" style={{ width: pct + '%' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    )
}

export default About