import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import WhyChooseUs from '../components/WhyChooseUs';
import CallToAction from '../components/CallToAction';

export default function Home() {
    return (
        <>
            <Hero />
            <FeaturedProducts />
            <WhyChooseUs />
            <CallToAction />
        </>
    );
}