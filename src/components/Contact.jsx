export default function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="container contact-inner">
                <span className="section-label reveal">Contact</span>
                <h2 className="section-title reveal">Let's Connect</h2>
                <p className="contact-text reveal">
                    I'm always open to new conversations, opportunities, and connections.
                    Whether you'd like to collaborate, share travel stories, or just say hello —
                    feel free to reach out.
                </p>
                <a href="mailto:muhammadamin@example.com" className="contact-email reveal">
                    muhammadamin@example.com
                </a>
                <div className="contact-socials reveal">
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-link"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect x="2" y="9" width="4" height="12" />
                            <circle cx="4" cy="4" r="2" />
                        </svg>
                        LinkedIn
                    </a>
                    <a
                        href="https://www.instagram.com/byzokirov"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-link"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                        Instagram
                    </a>
                    <a
                        href="https://t.me/zokirov_05"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-link"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-8.609 3.33c-2.068.8-4.133 1.598-5.724 2.21a405.15 405.15 0 0 1-2.849 1.09c-.42.147-.99.332-1.473.901-.728.855.075 1.644.357 1.882.397.335 4.673 1.566 4.673 1.566l1.832 5.731s.437 1.342 1.2 1.342c.525 0 .971-.311 1.263-.6l2.572-2.452 4.14 3.16s1.273.842 2.296.168c.594-.39.87-1.244.956-1.791.064-.405 2.08-10.625 2.456-13.028a4.533 4.533 0 0 0 .034-1.498c-.112-.474-.535-.734-.535-.734s-.395-.2-.771-.126z" />
                        </svg>
                        Telegram
                    </a>
                </div>
                <a href="mailto:muhammadamin@example.com" className="contact-btn reveal">
                    Get in Touch
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        </section>
    )
}
