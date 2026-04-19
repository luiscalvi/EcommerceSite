import React from 'react';
import { Link } from 'react-router-dom';

function NavBar({ cartCount }) {
    return (
        <nav className="navbar navbar-dark bg-dark px-4 py-2 sticky-top">
            <Link className="navbar-brand fw-bold text-warning" to="/">
                Stores R Us
            </Link>
            <div className="justify-content-between" id="navbarNav">
                <div className="navbar-nav ms-auto align-items-center">
                    <div className="nav-item">
                        <Link className="nav-link text-white position-relative d-flex align-items-center" to="/cart">
                            <i className="bi bi-cart3 fs-3"></i>
                            <span className="ms-1 fw-bold">Cart</span>
                            <span className="position-absolute top-0 start-50 translate-middle badge rounded-pill bg-warning text-dark">
                                {cartCount}
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;