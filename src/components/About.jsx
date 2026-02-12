import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function About() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Stagger text elements
            gsap.utils.toArray('.about-content .reveal').forEach((el, i) => {
                gsap.fromTo(
                    el,
                    { opacity: 0, y: 25 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        delay: i * 0.12,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 88%',
                        },
                    }
                )
            })

            // Image reveal
            gsap.fromTo(
                '.about-image-wrapper',
                { opacity: 0, x: -30 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.about-image-wrapper',
                        start: 'top 85%',
                    },
                }
            )

            // Stat counters
            gsap.utils.toArray('.about-stat-number').forEach((el) => {
                const target = parseInt(el.dataset.count, 10)
                gsap.fromTo(
                    el,
                    { innerText: 0 },
                    {
                        innerText: target,
                        duration: 1.5,
                        ease: 'power2.out',
                        snap: { innerText: 1 },
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 90%',
                        },
                        onUpdate: function () {
                            el.textContent = Math.round(gsap.getProperty(el, 'innerText'))
                            if (el.dataset.suffix) {
                                el.textContent += el.dataset.suffix
                            }
                        },
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="about" className="about" ref={sectionRef}>
            <div className="container about-grid">
                <div className="about-image-wrapper">
                    <img
                        className="about-image"
                        src="https://images.unsplash.com/photo-1527838832700-5059252407fa?w=600&h=750&fit=crop"
                        alt="Istanbul cityscape"
                    />
                </div>
                <div className="about-content">
                    <span className="section-label reveal">About Me</span>
                    <h2 className="section-title reveal">A Journey of Growth &amp; Discovery</h2>
                    <p className="about-text reveal">
                        I'm Muhammadamin — a university student living and studying in Turkey.
                        Over the past four years, I've immersed myself in a rich cultural
                        environment that has shaped my worldview and fueled my passion for
                        continuous learning.
                    </p>
                    <p className="about-text reveal">
                        Beyond academics, I'm deeply drawn to travel and discovering new
                        perspectives. Every city, every conversation, and every experience
                        adds a new dimension to who I am. I believe that growth happens
                        when you step outside your comfort zone.
                    </p>
                    <div className="about-stats reveal">
                        <div className="about-stat">
                            <span className="about-stat-number" data-count="4" data-suffix="+">0</span>
                            <span className="about-stat-label">Years in Turkey</span>
                        </div>
                        <div className="about-stat">
                            <span className="about-stat-number" data-count="12" data-suffix="+">0</span>
                            <span className="about-stat-label">Cities Explored</span>
                        </div>
                        <div className="about-stat">
                            <span className="about-stat-number" data-count="3">0</span>
                            <span className="about-stat-label">Languages</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
