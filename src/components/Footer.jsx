export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <footer className="footer">
            <div className="container footer-inner">
                <span className="footer-text">
                    &copy; {new Date().getFullYear()} Muhammadamin. All rights reserved.
                </span>
                <button className="footer-back-top" onClick={scrollToTop}>
                    Back to top &uarr;
                </button>
            </div>
        </footer>
    )
}
