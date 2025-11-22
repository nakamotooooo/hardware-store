import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <p>&copy; {new Date().getFullYear()} ProHardware. All rights reserved.</p>
                <div className={styles.socials}>
                    <span>Twitter</span>
                    <span>Instagram</span>
                    <span>Facebook</span>
                </div>
            </div>
        </footer>
    );
}
