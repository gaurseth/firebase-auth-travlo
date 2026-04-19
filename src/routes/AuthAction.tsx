import { useEffect } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';

export function AuthAction() {
  const [params] = useSearchParams();
  const mode = params.get('mode');
  const oobCode = params.get('oobCode') ?? '';

  const preserved = new URLSearchParams();
  if (oobCode) preserved.set('oobCode', oobCode);
  const apiKey = params.get('apiKey');
  if (apiKey) preserved.set('apiKey', apiKey);
  const lang = params.get('lang');
  if (lang) preserved.set('lang', lang);

  useEffect(() => {
    document.title = 'Travlo';
  }, []);

  switch (mode) {
    case 'resetPassword':
      return <Navigate to={`/reset-password?${preserved.toString()}`} replace />;
    case 'verifyEmail':
      return <Navigate to={`/verify-email?${preserved.toString()}`} replace />;
    default:
      return <Navigate to="/not-found" replace />;
  }
}
