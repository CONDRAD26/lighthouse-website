import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Contact() {
    return (
        <Container className="py-5">
            <h1 className="text-center mb-5">Contact Us</h1>

            <Row className="g-5">
                <Col lg={5}>
                    <h4 className="mb-4">Get in Touch</h4>
                    <p className="mb-3">
                        <FaMapMarkerAlt className="me-2 text-primary" />
                        Plot 12, Main Street, Gulu City
                    </p>
                    <p className="mb-3">
                        <FaPhone className="me-2 text-primary" />
                        +256 123 456 789
                    </p>
                    <p className="mb-3">
                        <FaWhatsapp className="me-2 text-success" />
                        +256 123 456 789
                    </p>
                    <p>
                        <FaEnvelope className="me-2 text-primary" />
                        info@lighthousetech.ug
                    </p>
                </Col>

                <Col lg={7}>
                    <Form className="p-4 bg-light rounded shadow-sm">
                        <Form.Group className="mb-3" controlId="name">
                            <Form.Label>Name</Form.Label>
                            <Form.Control type="text" placeholder="Your name" />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="phone">
                            <Form.Label>Phone / WhatsApp</Form.Label>
                            <Form.Control type="tel" placeholder="+256 ..." />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="message">
                            <Form.Label>Message</Form.Label>
                            <Form.Control as="textarea" rows={4} placeholder="How can we help you?" />
                        </Form.Group>
                        <Button variant="primary" className="w-100">
                            Send Message
                        </Button>
                    </Form>
                </Col>
            </Row>
        </Container>
    );
}