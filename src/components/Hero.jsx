import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                {/* Placeholder for video or high-res image */}
                <div className="overlay"></div>
                <img
                    src="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1904&auto=format&fit=crop"
                    alt="Luxury Perfume"
                    className="hero-image"
                />
            </div>

            <div className="hero-content container fade-in-up">
                <span className="hero-subtitle">The Essence of Elegance</span>
                <h1 className="hero-title">Discover Your<br />Signature Scent</h1>
                <p className="hero-description">
                    Crafted with rare ingredients for the discerning individual.
                </p>
                <a href="#shop" className="btn-primary">
                    Explore Collection
                </a>
            </div>
        </section>
    );
};

export default Hero;
