// src/components/Header.tsx
import { useEffect, useState } from 'react';
import { Navbar, Container, Nav, Image } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import lighthouseLogo from '../assets/lighthouse-logo.png';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <Navbar
            expand="lg"
            className={`custom-navbar ${scrolled ? 'navbar-scrolled' : ''}`}
            sticky="top"
        >
            <Container>
                {/* LOGO + NAME */}
                <Navbar.Brand
                    as={NavLink}
                    to="/"
                    className="d-flex align-items-center gap-3 text-decoration-none"
                >
                    <Image
                        src={lighthouseLogo}
                        alt="Lighthouse Logo"
                        style={{
                            height: scrolled ? '40px' : '55px',
                            transition: 'all 0.3s ease',
                        }}
                    />

                    <span
                        className="fw-bold d-none d-md-block"
                        style={{
                            fontSize: '1.2rem',
                            color: '#ffffff',
                        }}
                    >
                        Lighthouse Technologies
                    </span>
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="nav-collapse" />

                <Navbar.Collapse id="nav-collapse">
                    <Nav className="ms-auto align-items-center gap-2">

                        {['Home', 'Products', 'About', 'Contact'].map((item) => (
                            <Nav.Link
                                key={item}
                                as={NavLink}
                                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                className={({ isActive }) =>
                                    `nav-link nav-link-custom ${isActive ? 'active-link' : ''}`
                                }
                            >
                                {item}
                            </Nav.Link>
                        ))}

                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}