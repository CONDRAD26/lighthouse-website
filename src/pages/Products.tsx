import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import { products} from '../data/products';

export default function Products() {
    return (
        <Container className="py-5">
            <h1 className="text-center mb-5">Our Products</h1>
            <Row xs={1} md={2} lg={3} className="g-4">
                {products.map(product => (
                    <Col key={product.id}>
                        <ProductCard product={product} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}