import { useRef } from 'react'
import { Phone, Mail, Linkedin } from 'lucide-react'
import Title from './Title'

const Contact = () => {
    const formRef = useRef<HTMLFormElement>(null)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!formRef.current) return
        const data = new FormData(formRef.current)
        const name = String(data.get('from_name'))
        const email = String(data.get('from_email'))
        const subject = String(data.get('subject'))
        const message = String(data.get('message'))
        const body = 'Nom : ' + name + '%0AEmail : ' + email + '%0A%0AMessage :%0A' + message
        window.location.href = 'mailto:raphlevy55@gmail.com?subject=[Portfolio] ' + encodeURIComponent(subject) + ' - ' + encodeURIComponent(name) + '&body=' + body
    }

    return (
        <div id="Contact" className="p-10 mb-10 md:mb-32" style={{background:'rgba(0,0,0,0.3)'}}>
            <Title title="Contact" />
            <p className="text-center text-white/60 text-sm mb-10 -mt-4">Contactez-moi</p>
            <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto">
                <div className="flex flex-col gap-4 md:w-1/3">
                    <div className="p-5 rounded-xl border border-white/10" style={{background:'rgba(255,255,255,0.07)'}}>
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-lg" style={{background:'rgba(204,26,26,0.2)'}}>
                                <Phone className="w-5 h-5 text-accent" />
                            </div>
                            <div>
                                <p className="text-white/50 text-xs mb-1">Telephone</p>
                                <a href="tel:0785655828" className="text-white font-semibold hover:text-accent transition-colors">07 85 65 58 28</a>
                            </div>
                        </div>
                    </div>
                    <div className="p-5 rounded-xl border border-white/10" style={{background:'rgba(255,255,255,0.07)'}}>
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-lg" style={{background:'rgba(204,26,26,0.2)'}}>
                                <Mail className="w-5 h-5 text-accent" />
                            </div>
                            <div>
                                <p className="text-white/50 text-xs mb-1">Email</p>
                                <a href="mailto:raphlevy55@gmail.com" className="text-white font-semibold hover:text-accent transition-colors text-sm">raphlevy55@gmail.com</a>
                            </div>
                        </div>
                    </div>
                    <div className="p-5 rounded-xl border border-white/10" style={{background:'rgba(255,255,255,0.07)'}}>
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-lg" style={{background:'rgba(204,26,26,0.2)'}}>
                                <Linkedin className="w-5 h-5 text-accent" />
                            </div>
                            <div>
                                <p className="text-white/50 text-xs mb-1">LinkedIn</p>
                                <a href="https://www.linkedin.com/in/raphael-levy-129b88367/" target="_blank" rel="noopener noreferrer" className="text-white font-semibold hover:text-accent transition-colors text-sm">Raphael Levy</a>
                            </div>
                        </div>
                    </div>
                    <div className="p-5 rounded-xl border border-white/10" style={{background:'rgba(255,255,255,0.07)'}}>
                        <p className="text-accent font-bold text-sm mb-2">Disponibilites</p>
                        <p className="text-white/70 text-sm leading-relaxed">Disponible du lundi au vendredi. Reponse sous 24h en moyenne.</p>
                    </div>
                </div>
                <div className="md:w-2/3 p-6 rounded-xl border border-white/10" style={{background:'rgba(255,255,255,0.07)'}}>
                    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">Nom</label>
                                <input type="text" name="from_name" required placeholder="Votre nom" className="bg-white/10 border border-white/20 rounded-xl text-white px-4 py-3 text-sm outline-none focus:border-red-500" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">Email</label>
                                <input type="email" name="from_email" required placeholder="votre@email.com" className="bg-white/10 border border-white/20 rounded-xl text-white px-4 py-3 text-sm outline-none focus:border-red-500" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">Sujet</label>
                            <input type="text" name="subject" required placeholder="Objet de votre message" className="bg-white/10 border border-white/20 rounded-xl text-white px-4 py-3 text-sm outline-none focus:border-red-500" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">Message</label>
                            <textarea name="message" required rows={5} placeholder="Votre message..." className="bg-white/10 border border-white/20 rounded-xl text-white px-4 py-3 text-sm outline-none focus:border-red-500 resize-none" />
                        </div>
                        <button type="submit" className="w-full py-3 rounded-xl font-bold text-white text-sm transition-all hover:-translate-y-0.5" style={{background:'#cc1a1a',boxShadow:'0 4px 20px rgba(180,0,0,0.4)'}}>
                            Ouvrir dans ma messagerie
                        </button>
                        <p className="text-white/30 text-xs text-center">Votre client mail s'ouvrira avec le message pre-rempli</p>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contact
