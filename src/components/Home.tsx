import { useEffect, useRef } from 'react'
import img from '../assets/img.jpg'

const ctaStyle: React.CSSProperties = {
    background: '#cc1a1a',
    boxShadow: '0 4px 20px rgba(180,0,0,0.5)',
    fontFamily: 'Montserrat, sans-serif',
}

const heroStyle: React.CSSProperties = {
    minHeight: '85vh',
}

const Home = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const parent = canvas.parentElement!
        let animId: number

        const resize = () => {
            canvas.width = parent.offsetWidth
            canvas.height = parent.offsetHeight
        }

        const draw = () => {
            const ctx = canvas.getContext('2d')!
            const W = canvas.width
            const H = canvas.height
            ctx.clearRect(0, 0, W, H)

            type Curve = { sx: number; sy: number; cx1: number; cy1: number; cx2: number; cy2: number; ex: number; ey: number; a: number }
            const curves: Curve[] = [
                { sx: W*0.0,  sy: H*1.1,  cx1: W*0.2,  cy1: H*0.6,  cx2: W*0.45, cy2: H*0.1,  ex: W*0.85, ey: H*0.35, a: 0.22 },
                { sx: W*0.0,  sy: H*0.85, cx1: W*0.15, cy1: H*0.5,  cx2: W*0.4,  cy2: H*0.08, ex: W*0.9,  ey: H*0.28, a: 0.14 },
                { sx: W*0.05, sy: H*1.3,  cx1: W*0.25, cy1: H*0.65, cx2: W*0.5,  cy2: H*0.15, ex: W*0.95, ey: H*0.42, a: 0.10 },
                { sx: W*0.0,  sy: H*0.7,  cx1: W*0.1,  cy1: H*0.35, cx2: W*0.35, cy2: H*0.05, ex: W*0.75, ey: H*0.2,  a: 0.08 },
            ]

            curves.forEach(c => {
                const grad = ctx.createLinearGradient(c.sx, c.sy, c.ex, c.ey)
                grad.addColorStop(0,    'rgba(255,160,160,0)')
                grad.addColorStop(0.4,  'rgba(255,200,200,' + c.a + ')')
                grad.addColorStop(0.75, 'rgba(255,240,240,' + (c.a * 1.6) + ')')
                grad.addColorStop(1,    'rgba(255,255,255,0)')
                ctx.beginPath()
                ctx.moveTo(c.sx, c.sy)
                ctx.bezierCurveTo(c.cx1, c.cy1, c.cx2, c.cy2, c.ex, c.ey)
                ctx.strokeStyle = grad
                ctx.lineWidth = 1.2
                ctx.stroke()
            })

            const dots: [number, number][] = [
                [W*0.1, H*0.15], [W*0.2, H*0.07], [W*0.07, H*0.4],
                [W*0.35, H*0.05], [W*0.7, H*0.1], [W*0.88, H*0.5],
                [W*0.94, H*0.78], [W*0.6, H*0.85],
            ]
            dots.forEach(([x, y]) => {
                ctx.beginPath()
                ctx.arc(x, y, 2, 0, Math.PI * 2)
                ctx.fillStyle = 'rgba(255,200,200,0.4)'
                ctx.fill()
            })
        }

        const animate = () => {
            draw()
            animId = requestAnimationFrame(animate)
        }

        resize()
        animate()
        window.addEventListener('resize', resize)

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <div id="Home" className="relative flex flex-col items-center justify-center text-center overflow-hidden" style={heroStyle}>
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 px-4 py-16 w-full">

                {/* Texte à gauche */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">

                    <div className="flex items-center gap-2 border border-white/40 rounded-full px-4 py-1.5 text-xs font-bold tracking-widest text-white/90 uppercase mb-6">
                        Portfolio Professionnel 2025
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight">
                        Raphaël Levy
                    </h1>

                    <p className="text-base md:text-lg text-white/90 mb-5 leading-relaxed">
                        Technicien Support Informatique chez <strong>SFR</strong><br />
                        Étudiant en BTS SIO option SISR
                    </p>

                    <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-8">
                        {['BTS SIO SISR', 'Support N1', 'SFR'].map(tag => (
                            <span key={tag} className="border border-white/40 rounded-full px-4 py-1 text-xs text-white/90 font-medium">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <a href="#About" className="px-10 py-3 rounded-xl font-bold text-white text-base transition-all hover:-translate-y-0.5" style={ctaStyle}>
                        Decouvrir
                    </a>
                </div>

                {/* Photo à droite */}
                <div className="hidden md:block flex-shrink-0">
                    <img
                        src={img}
                        alt="Raphaël Levy"
                        className="w-80 h-80 object-cover"
                        style={{
                            borderRadius: '30% 70% 70% 30% / 67% 62% 38% 33%',
                            border: '6px solid rgba(255,255,255,0.2)',
                            boxShadow: '0 0 40px rgba(200,0,0,0.4)',
                        }}
                    />
                </div>

            </div>
        </div>
    )
}

export default Home