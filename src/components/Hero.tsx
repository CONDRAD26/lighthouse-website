import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Hero() {
    return (
        <section
            className="position-relative text-white d-flex align-items-center"
            style={{
                minHeight: '90vh',
                background: '#000',
                overflow: 'hidden',
            }}
        >
            {/* Background slideshow */}
            <div className="hero-slideshow position-absolute top-0 start-0 w-100 h-100">
                <div className="slide"></div>
                <div className="slide"></div>
                <div className="slide"></div>
                <div className="slide"></div>
            </div>

            {/* Dark + red overlay */}
            <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.85), rgba(139,0,0,0.7))'
                }}
            ></div>

            <Container className="position-relative z-2 text-center py-5">
                <h1 className="display-3 fw-bold mb-4 hero-title">
                    Secure Your World with <span className="text-danger">Lighthouse</span>
                </h1>

                <p className="lead fs-4 mb-5 opacity-90">
                    Professional Hikvision CCTV • Security Lights • Electric Fences <br />
                    Trusted Solutions for Homes & Businesses in Gulu & Northern Uganda
                </p>

                <div className="d-flex flex-column flex-sm-row gap-4 justify-content-center">

                    {/* RED BUTTON */}
                    <Button
                        as={Link}
                        to="/products"
                        size="lg"
                        className="px-5 py-3 fw-bold shadow-lg btn-red"
                    >
                        Explore Products
                    </Button>

                    {/* OUTLINE BUTTON */}
                    <Button
                        size="lg"
                        className="px-5 py-3 fw-bold shadow-lg btn-outline-custom"
                        onClick={() =>
                            window.open(
                                'https://wa.me/256123456789?text=Hello%20Lighthouse%20Team',
                                '_blank'
                            )
                        }
                    >
                        WhatsApp Us Now
                    </Button>
                </div>
            </Container>
        </section>
    );
}