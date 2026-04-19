import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { confirmPasswordReset, verifyPasswordResetCode } from 'firebase/auth';
import { auth } from '../firebase';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';

type Phase = 'verifying' | 'ready' | 'submitting' | 'done' | 'invalid';

export function ResetPassword() {
  const [params] = useSearchParams();
  const oobCode = params.get('oobCode') ?? '';

  const [phase, setPhase] = useState<Phase>('verifying');
  const [email, setEmail] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!oobCode) {
      setPhase('invalid');
      setError('This password reset link is missing its code. Please request a new one from the Travlo app.');
      return;
    }
    verifyPasswordResetCode(auth, oobCode)
      .then((verifiedEmail) => {
        setEmail(verifiedEmail);
        setPhase('ready');
      })
      .catch(() => {
        setPhase('invalid');
        setError('This password reset link is invalid or has expired. Please request a new one from the Travlo app.');
      });
  }, [oobCode]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setPhase('submitting');
    try {
      await confirmPasswordReset(auth, oobCode, password);
      setPhase('done');
    } catch (err) {
      const code = (err as { code?: string })?.code;
      setPhase('ready');
      if (code === 'auth/weak-password') {
        setError('That password is too weak. Try a longer one.');
      } else if (code === 'auth/expired-action-code' || code === 'auth/invalid-action-code') {
        setPhase('invalid');
        setError('This password reset link has expired. Please request a new one from the Travlo app.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    }
  }

  return (
    <Layout>
      <Card>
        {phase === 'verifying' && (
          <div className="status">
            <div className="status-icon loading">◠</div>
            <p>Checking your reset link…</p>
          </div>
        )}

        {phase === 'invalid' && (
          <>
            <div className="status">
              <div className="status-icon error">!</div>
              <h1>Link not valid</h1>
            </div>
            {error && <div className="alert alert-error">{error}</div>}
          </>
        )}

        {(phase === 'ready' || phase === 'submitting') && (
          <>
            <span className="eyebrow">Reset password</span>
            <h1>
              Choose a new <span className="accent">password</span>
            </h1>
            {email && <p>for <strong style={{ color: 'var(--text)' }}>{email}</strong></p>}

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={onSubmit}>
              <div className="form-row">
                <label htmlFor="password">New password</label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={phase === 'submitting'}
                  required
                />
              </div>
              <div className="form-row">
                <label htmlFor="confirm">Confirm new password</label>
                <input
                  id="confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  disabled={phase === 'submitting'}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={phase === 'submitting'}>
                {phase === 'submitting' ? 'Saving…' : 'Save new password'}
              </button>
            </form>
          </>
        )}

        {phase === 'done' && (
          <div className="status">
            <div className="status-icon success">✓</div>
            <h1>Password updated</h1>
            <p>You can now sign in to Travlo with your new password.</p>
          </div>
        )}
      </Card>
    </Layout>
  );
}
