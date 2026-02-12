import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const milestones = [
    {
        year: '2022',
        title: 'New Beginnings',
        text: 'Moved to Turkey to begin my university journey — a bold step into an entirely new culture, language, and way of life.',
    },
    {
        year: '2023',
        title: 'Cultural Immersion',
        text: 'Adapted to university life, forged meaningful friendships across cultures, and began exploring the historic cities of Anatolia.',
    },
    {
        year: '2024',
        title: 'Academic Growth',
        text: 'Deepened my academic pursuits while traveling to new regions. Started developing a clearer vision for my future path.',
    },
    {
        year: '2025',
        title: 'Expanding Horizons',
        text: 'Embracing new challenges, connecting with international communities, and preparing for the next chapter of my journey.',
    },
]

export default function Journey() {
    const sectionRef = useRef(null)
    const lineRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Timeline line draw
            gsap.fromTo(
                lineRef.current,
                { height: 0 },
                {
                    height: '100%',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 60%',
                        end: 'bottom 70%',
                        scrub: 1,
                    },
                }
            )

            // Cards fade in
            gsap.utils.toArray('.timeline-item').forEach((item, i) => {
                gsap.fromTo(
                    item,
                    { opacity: 0, x: 30 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: item,
                            start: 'top 85%',
                        },
                    }
                )

                // Make dot active
                gsap.to(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 75%',
                        onEnter: () => item.classList.add('is-active'),
                    },
                })
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="journey" className="journey" ref={sectionRef}>
            <div className="container">
                <div className="journey-header">
                    <span className="section-label reveal">Experience</span>
                    <h2 className="section-title reveal">My Journey</h2>
                    <p className="reveal">
                        Four years of growth, discovery, and transformation — a timeline of the moments that shaped me.
                    </p>
                </div>
                <div className="timeline">
                    <div className="timeline-line-progress" ref={lineRef} />
                    {milestones.map((m, i) => (
                        <div className="timeline-item" key={i}>
                            <div className="timeline-dot" />
                            <span className="timeline-year">{m.year}</span>
                            <div className="timeline-card">
                                <h3>{m.title}</h3>
                                <p>{m.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
