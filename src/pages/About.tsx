import { Container, Row, Col } from 'react-bootstrap';

export default function About() {
    return (
        <Container className="py-5">
            <h1 className="text-center mb-5">About Us</h1>
            <p className="lead text-center mb-5">
                Lighthouse Technologies provides reliable Hikvision security solutions in Gulu and Northern Uganda.
            </p>
            <Row className="justify-content-center">
                <Col md={8}>
                    <p>
                        We are committed to delivering high-quality CCTV cameras, professional installation,
                        and excellent after-sales support. Our focus is on genuine products and customer satisfaction.
                    </p>
                    <p>
                        Whether you need surveillance for your home, shop, office or institution,
                        we have the right Hikvision solution for you.
                    </p>
                </Col>
            </Row>
        </Container>
    );
}