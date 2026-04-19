import { Layout } from '../components/Layout';
import { Card } from '../components/Card';

export function NotFound() {
  return (
    <Layout>
      <Card>
        <div className="status">
          <div className="status-icon error">?</div>
          <h1>
            Nothing to see <span className="accent">here</span>
          </h1>
          <p>
            This page handles account actions like password resets and email verification.
            If you got here by mistake, head back to the Travlo app.
          </p>
        </div>
        <p className="helper">
          <a href="https://travlo.us">Go to travlo.us →</a>
        </p>
      </Card>
    </Layout>
  );
}
