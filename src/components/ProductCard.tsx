// src/components/ProductCard.tsx
import { Card, Button, Badge } from 'react-bootstrap';

interface Product {
    id: number;
    name: string;
    description: string;
    price: string;
    image: string;
    officialLink: string;
    datasheetLink?: string;
}

interface Props {
    product: Product;
}

export default function ProductCard({ product }: Props) {
    return (
        <Card className="h-100 shadow-lg border-0 hover-shadow transition-all"
            style={{ borderRadius: '12px', overflow: 'hidden', backgroundColor: '#1a1a1a' }}>

            {/* IMAGE */}
            <div className="position-relative">
                <Card.Img
                    variant="top"
                    src={product.image}
                    alt={product.name}
                    style={{
                        height: '240px',
                        objectFit: 'cover',
                        backgroundColor: '#f5f5f5',
                    }}
                />

                {/* Badge for premium/high-end models */}
                {product.price.includes("950") || product.price.includes("980") ? (
                    <Badge
                        bg="danger"
                        className="position-absolute top-0 end-0 m-2 px-3 py-2"
                        style={{ fontSize: '0.85rem', fontWeight: 600 }}
                    >
                        8MP Premium
                    </Badge>
                ) : null}
            </div>

            {/* BODY */}
            <Card.Body className="d-flex flex-column p-4 text-white">
                <Card.Title
                    className="mb-3 fw-bold"
                    style={{ minHeight: '55px', color: '#ff1a1a' }}
                >
                    {product.name}
                </Card.Title>

                <Card.Text
                    className="text-light flex-grow-1 mb-4"
                    style={{ fontSize: '0.95rem' }}
                >
                    {product.description}
                </Card.Text>

                {/* PRICE & ACTIONS */}
                <div className="mt-auto">
                    <Card.Text className="fs-5 fw-bold mb-3" style={{ color: '#ffffff' }}>
                        {product.price}
                    </Card.Text>

                    <div className="d-flex gap-2 flex-wrap">
                        <Button
                            variant="outline-light"
                            size="sm"
                            href={product.officialLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-grow-1 fw-bold"
                        >
                            View Specs
                        </Button>

                        <Button
                            variant="danger"
                            size="sm"
                            className="flex-grow-1 fw-bold"
                            onClick={() => {
                                window.open(
                                    `https://wa.me/256123456789?text=I'm interested in: ${encodeURIComponent(product.name)} (${product.price})`,
                                    '_blank'
                                );
                            }}
                        >
                            WhatsApp Inquiry
                        </Button>
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
}