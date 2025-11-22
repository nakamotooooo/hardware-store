import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Pro<span className={styles.highlight}>Hardware</span>
                </Link>
                <ul className={styles.navLinks}>
                    <li><Link href="/" className={styles.link}>Home</Link></li>
                    <li><Link href="/about" className={styles.link}>About</Link></li>
                    <li><Link href="/contact" className={styles.link}>Contact</Link></li>
                </ul>
            </div>
        </nav>
    );
}
