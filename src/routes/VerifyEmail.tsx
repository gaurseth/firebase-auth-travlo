import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { applyActionCode } from 'firebase/auth';
import { auth } from '../firebase';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';

type Phase = 'verifying' | 'done' | 'invalid';

export function VerifyEmail() {
  const [params] = useSearchParams();
  const oobCode = params.get('oobCode') ?? '';

  const [phase, setPhase] = useState<Phase>('verifying');
  const [error, setError] = useState<string | null>(null);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    if (!oobCode) {
      setPhase('invalid');
      setError('This verification link is missing its code. Please request a new one from the Travlo app.');
      return;
    }
    applyActionCode(auth, oobCode)
      .then(() => setPhase('done'))
      .catch((err) => {
        const code = (err as { code?: string })?.code;
        setPhase('invalid');
        if (code === 'auth/expired-action-code') {
          setError('This verification link has expired. Please request a new one from the Travlo app.');
        } else if (code === 'auth/invalid-action-code') {
          setError('This verification link is invalid or has already been used.');
        } else {
          setError('We could not verify your email. Please try again or request a new link.');
        }
      });
  }, [oobCode]);

  return (
    <Layout>
      <Card>
        {phase === 'verifying' && (
          <div className="status">
            <div className="status-icon loading">◠</div>
            <h1>Verifying your email…</h1>
            <p>Hang tight — this only takes a second.</p>
          </div>
        )}

        {phase === 'done' && (
          <div className="status">
            <div className="status-icon success">✓</div>
            <h1>
              Email <span className="accent">verified</span>
            </h1>
            <p>Your Travlo account is all set. You can close this tab and head back to the app.</p>
          </div>
        )}

        {phase === 'invalid' && (
          <>
            <div className="status">
              <div className="status-icon error">!</div>
              <h1>Link not valid</h1>
            </div>
            {error && <div className="alert alert-error">{error}</div>}
            <p className="helper">Open the Travlo app and request a new verification email.</p>
          </>
        )}
      </Card>
    </Layout>
  );
}
