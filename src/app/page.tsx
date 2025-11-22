import Image from "next/image";
import Link from "next/link";
import { products } from "@/data";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ position: 'relative', height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: -1 }}>
          <Image
            src="https://images.unsplash.com/photo-1581783342308-f792ca43d5bc?q=80&w=2070&auto=format&fit=crop"
            alt="Hardware Store"
            fill
            style={{ objectFit: 'cover', filter: 'brightness(0.4)' }}
            priority
          />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Build Your <span style={{ color: 'var(--primary)' }}>Dreams</span><br />
            With Premium Tools
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Equip yourself with the finest hardware and tools for any project. Professional grade quality for professionals and DIY enthusiasts.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link href="/products/1" className="btn btn-primary">
              Shop Now
            </Link>
            <Link href="/contact" className="btn" style={{ backgroundColor: 'var(--surface)', color: 'var(--text-main)', border: '1px solid var(--border)' }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--surface)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Premium Quality</h3>
              <p style={{ color: 'var(--text-muted)' }}>We source only the best tools from top manufacturers worldwide.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Expert Advice</h3>
              <p style={{ color: 'var(--text-muted)' }}>Our team of experts is here to help you choose the right tool for the job.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Lifetime Warranty</h3>
              <p style={{ color: 'var(--text-muted)' }}>Most of our hand tools come with a lifetime warranty for your peace of mind.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
