import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './theme.css';
import { AuthAction } from './routes/AuthAction';
import { ResetPassword } from './routes/ResetPassword';
import { VerifyEmail } from './routes/VerifyEmail';
import { NotFound } from './routes/NotFound';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/not-found" replace />} />
        <Route path="/auth/action" element={<AuthAction />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
