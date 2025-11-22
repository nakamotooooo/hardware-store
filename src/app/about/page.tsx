import Image from "next/image";

export default function About() {
    return (
        <div className="container" style={{ padding: '5rem 1rem' }}>
            <h1 className="section-title">About ProHardware</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                <div>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                        Founded in 1995, ProHardware has been the go-to destination for professionals and serious DIYers who demand the best. We believe that quality tools are an investment in your craft, and we are committed to providing only the highest standard of equipment.
                    </p>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
                        Our mission is simple: to empower you to build, repair, and create with confidence. Whether you are a contractor working on a skyscraper or a hobbyist building a birdhouse, we have the tools and expertise to support you every step of the way.
                    </p>
                </div>
                <div style={{ position: 'relative', height: '400px', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <Image
                        src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2000&auto=format&fit=crop"
                        alt="Workshop"
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                </div>
            </div>
        </div>
    );
}
