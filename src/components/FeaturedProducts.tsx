import { useState } from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const categories = ['All', 'CCTV', 'Security Lights', 'Electric Fences', 'Solar'];

export default function Products() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredProducts =
        activeCategory === 'All'
            ? products
            : products.filter((p) => p.category === activeCategory);

    return (
        <section className="products-section py-5" style={{ background: '#f8f9fa' }}>
            <Container>
                {/* TITLE */}
                <h2 className="text-center fw-bold mb-3" style={{ color: '#b30000' }}>
                    Our Security Solutions
                </h2>
                <p className="text-center text-muted mb-5">
                    CCTV • Security Lights • Electric Fencing • Solar Installations
                </p>

                {/* CATEGORY FILTER */}
                <Nav className="justify-content-center mb-5 flex-wrap gap-2">
                    {categories.map((cat) => (
                        <Nav.Item key={cat}>
                            <Nav.Link
                                onClick={() => setActiveCategory(cat)}
                                className={`category-btn ${activeCategory === cat ? 'active-category' : ''}`}
                            >
                                {cat}
                            </Nav.Link>
                        </Nav.Item>
                    ))}
                </Nav>

                {/* PRODUCTS GRID */}
                <Row className="g-4">
                    {filteredProducts.map((product) => (
                        <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
                            <ProductCard product={product} />
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}