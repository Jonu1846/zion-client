import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="back-link">
        Go back home
      </Link>
    </section>
  );
}
