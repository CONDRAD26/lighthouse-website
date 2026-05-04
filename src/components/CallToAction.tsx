import { Container, Button } from 'react-bootstrap';

export default function CallToAction() {
    return (
        <div className="bg-primary text-white text-center py-5">
            <Container>
                <h3 className="mb-4">Ready to Secure Your Property?</h3>
                <p className="lead mb-4">Contact us today for Hikvision CCTV solutions</p>
                <Button
                    variant="light"
                    size="lg"
                    onClick={() => window.open('https://wa.me/256123456789?text=Hello%20Lighthouse%20Team', '_blank')}
                >
                    WhatsApp Us Now
                </Button>
            </Container>
        </div>
    );
}