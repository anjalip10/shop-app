
import { useState } from "react";
import { IoIosCart } from "react-icons/io";
import { RxHamburgerMenu } from "react-icons/rx";
import { Link } from "react-router-dom";

type NavbarProps = {
    cartCount: number;
};

export default function Navbar({ cartCount }: NavbarProps) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <h2 className="shopZ">Shop Z</h2>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                <RxHamburgerMenu />

            </button>

            <div className={`nav-links ${menuOpen ? "active" : ""}`}>
                <Link to="/home">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/about">About</Link>
            </div>

            <div className="navbar-cart">
                <div className="navbar-cart-content">
                    <IoIosCart />
                    <span className="navbar-cart-count">({cartCount})</span>
                </div>
            </div>
        </nav>
    );
}