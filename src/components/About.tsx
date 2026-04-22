import Title from "./Title"
import img from '../assets/img.jpg'
import { CalendarSync, LetterText, Paintbrush } from "lucide-react";

const aboutSections = [
    {
        id: 1,
        title: "Technicien Support N1",
        description: "Support informatique chez SFR, gestion des incidents et assistance utilisateurs.",
        icon: <LetterText className="text-accent scale-150" />,
    },
    {
        id: 2,
        title: "Réseaux & Systèmes",
        description: "Maîtrise des bases des réseaux, administration système et infrastructure.",
        icon: <CalendarSync className="text-accent scale-150" />,
    },
    {
        id: 3,
        title: "Développeur Web",
        description: "Création d'interfaces web modernes et attrayantes avec les technologies actuelles.",
        icon: <Paintbrush className="text-accent scale-150" />,
    },
];

const About = () => {
    return (
        <div
            className="p-10 mb-10 md:mb-32"
            id="About"
            style={{ background: 'rgba(0,0,0,0.25)' }}
        >
            <Title title="À propos" />
            <div className="md:min-h-screen flex justify-center items-center">
                <div className="hidden md:block">
                    <img src={img} alt="Raphaël Levy" className="w-96 object-cover rounded-xl shadow-2xl border border-white/10" />
                </div>
                <div className="md:ml-8 space-y-4">
                    {aboutSections.map((section) => (
                        <div
                            key={section.id}
                            className="flex flex-col md:flex-row items-center p-5 rounded-xl md:w-96 shadow-xl border border-white/10"
                            style={{ background: 'rgba(255,255,255,0.07)' }}
                        >
                            <div className="mb-2 md:mb-0">{section.icon}</div>
                            <div className="md:ml-4 text-center md:text-left">
                                <h2 className="text-xl font-bold mb-1 text-white">{section.title}</h2>
                                <p className="text-sm text-white/70">{section.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default About