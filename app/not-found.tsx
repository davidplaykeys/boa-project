import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap" style={{ textAlign: 'center' }}>
        <p className="eyebrow">Page not found</p>
        <h2>This page wandered off.</h2>
        <p className="subtext" style={{ margin: '20px auto 32px' }}>
          The page you were looking for doesn’t exist. Let’s get you back to the garden.
        </p>
        <Link href="/" className="btn btn-navy">
          Back to home
        </Link>
      </div>
    </section>
  );
}
