import Link from 'next/link';
import Image from 'next/image';
import styles from './ProductCard.module.css';

interface ProductProps {
    id: string;
    name: string;
    price: number;
    image: string;
}

export default function ProductCard({ id, name, price, image }: ProductProps) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image src={image} alt={name} fill style={{ objectFit: 'cover' }} />
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{name}</h3>
                <p className={styles.price}>${price.toFixed(2)}</p>
                <Link href={`/products/${id}`} className="btn btn-primary">
                    View Details
                </Link>
            </div>
        </div>
    );
}
