import { products } from "@/data";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = products.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <div className="container" style={{ padding: '5rem 1rem' }}>
            <Link href="/" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                &larr; Back to Products
            </Link>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                <div style={{ position: 'relative', height: '500px', backgroundColor: '#000', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                </div>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-main)' }}>{product.name}</h1>
                    <p style={{ fontSize: '2rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '2rem' }}>${product.price.toFixed(2)}</p>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
                        {product.description}
                    </p>
                    <button className="btn btn-primary" style={{ width: '100%', maxWidth: '300px' }}>
                        Add to Cart
                    </button>

                    <div style={{ marginTop: '3rem', padding: '2rem', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Product Features</h3>
                        <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                            <li>Professional grade durability</li>
                            <li>Ergonomic design for comfort</li>
                            <li>Industry leading performance</li>
                            <li>1 year manufacturer warranty</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
