import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const images = [
    {
        src: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=750&fit=crop',
        title: 'Istanbul',
        caption: 'Where East meets West',
    },
    {
        src: 'https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=600&h=750&fit=crop',
        title: 'Cappadocia',
        caption: 'Ancient valleys and horizons',
    },
    {
        src: 'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=600&h=750&fit=crop',
        title: 'Antalya',
        caption: 'Mediterranean serenity',
    },
    {
        src: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=600&h=750&fit=crop',
        title: 'Pamukkale',
        caption: 'Nature\'s white terraces',
    },
    {
        src: 'https://images.unsplash.com/photo-1549918864-48ac978761a4?w=600&h=750&fit=crop',
        title: 'Ephesus',
        caption: 'Walking through history',
    },
    {
        src: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=600&h=750&fit=crop',
        title: 'Trabzon',
        caption: 'Black Sea beauty',
    },
]

export default function Travel() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.travel-card').forEach((card, i) => {
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        delay: i * 0.08,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                        },
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="travel" className="travel" ref={sectionRef}>
            <div className="container">
                <div className="travel-header">
                    <span className="section-label reveal">Gallery</span>
                    <h2 className="section-title reveal">Exploring the World</h2>
                    <p className="reveal">
                        A visual diary of the places that have left their mark on me.
                    </p>
                </div>
                <div className="travel-grid">
                    {images.map((img, i) => (
                        <div className="travel-card" key={i}>
                            <img src={img.src} alt={img.title} loading="lazy" />
                            <div className="travel-card-overlay">
                                <h4>{img.title}</h4>
                                <span>{img.caption}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
