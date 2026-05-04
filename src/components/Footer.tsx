import { Container } from 'react-bootstrap';
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-dark text-white py-4 mt-auto">
            <Container className="text-center">
                <p className="mb-2">© {new Date().getFullYear()} Lighthouse Technologies – Gulu, Uganda</p>

                <p className="mb-2">
                    <FaMapMarkerAlt className="me-2" />
                    Plot 12, Main Street, Gulu City
                </p>

                <p className="mb-1">
                    <FaPhone className="me-2" /> +256 123 456 789
                    <span className="mx-3">|</span>
                    <FaWhatsapp className="me-2 text-success" /> +256 123 456 789
                </p>

                <p className="mb-0">
                    <FaEnvelope className="me-2" /> info@lighthousetech.ug
                </p>
            </Container>
        </footer>
    );
}