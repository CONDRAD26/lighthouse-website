import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaShieldAlt, FaTools, FaMapMarkerAlt } from 'react-icons/fa';

export default function WhyChooseUs() {
    return (
        <Container className="py-5 bg-light">
            <h2 className="text-center mb-5">Why Choose Us?</h2>
            <Row className="g-4 text-center">
                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm p-4">
                        <FaShieldAlt size={48} className="text-primary mb-3" />
                        <h5>Official Hikvision Partner</h5>
                        <p className="text-muted">Genuine products with warranty</p>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm p-4">
                        <FaTools size={48} className="text-primary mb-3" />
                        <h5>Professional Installation</h5>
                        <p className="text-muted">Expert setup in Gulu</p>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm p-4">
                        <FaMapMarkerAlt size={48} className="text-primary mb-3" />
                        <h5>Local Support</h5>
                        <p className="text-muted">Fast service in Northern Uganda</p>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}