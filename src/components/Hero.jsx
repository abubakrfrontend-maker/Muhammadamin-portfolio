import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

            tl.fromTo('.hero-name', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 }, 0.3)
                .fromTo('.hero-subtitle', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.6)
                .fromTo('.hero-divider', { scaleX: 0 }, { scaleX: 1, duration: 0.6 }, 0.8)
                .fromTo('.hero-description', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.9)
                .fromTo('.hero-cta', { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.7 }, 1.1)
                .fromTo(
                    '.hero-image',
                    { opacity: 0, scale: 0.95, y: 30 },
                    { opacity: 1, scale: 1, y: 0, duration: 1.2 },
                    0.4
                )
                .fromTo(
                    '.hero-image-accent',
                    { opacity: 0, x: 20, y: -20 },
                    { opacity: 1, x: 0, y: 0, duration: 0.8 },
                    0.8
                )

            // Subtle parallax on image
            gsap.to('.hero-image', {
                y: -40,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1,
                },
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="hero" className="hero" ref={sectionRef}>
            <div className="container hero-inner">
                <div className="hero-content">
                    <h1 className="hero-name">
                        Muhammad<span>amin</span>
                    </h1>
                    <p className="hero-subtitle">
                        Student in Turkey &bull; Explorer &bull; Lifelong Learner
                    </p>
                    <div className="hero-divider" />
                    <p className="hero-description">
                        Passionate about travel, culture, and continuous growth.
                        Currently studying in Turkey and discovering the beauty
                        of the world, one experience at a time.
                    </p>
                    <a href="#contact" className="hero-cta" onClick={(e) => {
                        e.preventDefault()
                        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}>
                        Get in touch <span className="hero-cta-arrow" />
                    </a>
                </div>
                <div className="hero-image-wrapper">
                    <img
                        className="hero-image"
                        src="/Gemini_Generated_Image_edl5qxedl5qxedl5.png"
                        alt="Muhammadamin portrait"
                    />
                    <div className="hero-image-accent" />
                </div>
            </div>
        </section>
    )
}
