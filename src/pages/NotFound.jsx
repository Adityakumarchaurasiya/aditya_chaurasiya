import Button from '../components/Button';
import SEO from '../components/SEO';

/**
 * Accessible 404 page for unmatched routes.
 */
export default function NotFound() {
  return (
    <>
      <SEO title="404 Not Found" description="Page not found." path="/404" />

      <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center sm:px-6">
        <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-accent">
          404
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-ink sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-muted">
          The page you requested does not exist or may have been moved.
        </p>
        <div className="mt-8">
          <Button to="/" variant="primary">
            Return Home
          </Button>
        </div>
      </section>
    </>
  );
}
