import { useState, useEffect } from "react";
import { IoMenuOutline } from "react-icons/io5";

const MobileMenu = () => {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    if (windowWidth > 1152) return null;

    return (
        <div>
            <button onClick={() => setIsOpen(!isOpen)}>
                <IoMenuOutline size={32} />
            </button>
            {isOpen && (
                <div className="mobile-menu">
                    <nav>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/about">Explore</a></li>
                            <li><a href="/travel">Travel</a></li>
                            <li><a href="/blog">Blog</a></li>
                            <li><a href="/pricing">Pricing</a></li>
                        </ul>
                    </nav>
                    <div>
                        <a href="/login" className="btn">Login</a>
                        <a href="/signup" className="btn">Sign Up</a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MobileMenu;