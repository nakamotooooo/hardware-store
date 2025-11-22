export default function Contact() {
    return (
        <div className="container" style={{ padding: '5rem 1rem' }}>
            <h1 className="section-title">Contact Us</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Get in Touch</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Have a question about a product or need advice on a project? Our team is ready to help. Fill out the form or visit us in store.
                    </p>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Store Location</h3>
                        <p style={{ color: 'var(--text-muted)' }}>123 Industrial Ave<br />Builder City, ST 12345</p>
                    </div>

                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Hours</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Mon-Fri: 7am - 8pm<br />Sat-Sun: 8am - 6pm</p>
                    </div>
                </div>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                    <div>
                        <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Name</label>
                        <input type="text" id="name" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', backgroundColor: 'var(--background)', color: 'var(--text-main)' }} />
                    </div>
                    <div>
                        <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Email</label>
                        <input type="email" id="email" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', backgroundColor: 'var(--background)', color: 'var(--text-main)' }} />
                    </div>
                    <div>
                        <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Message</label>
                        <textarea id="message" rows={5} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', backgroundColor: 'var(--background)', color: 'var(--text-main)', fontFamily: 'inherit' }}></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Send Message</button>
                </form>
            </div>
        </div>
    );
}
