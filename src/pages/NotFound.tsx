import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <section
      style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem 1.25rem',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 14px',
          borderRadius: '9999px',
          background: 'var(--accent-dim)',
          border: '1px solid var(--border-strong)',
          color: 'var(--accent)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.78rem',
          fontWeight: 600,
          marginBottom: '1.5rem',
          letterSpacing: '0.06em',
        }}
      >
        <Compass size={14} />
        <span>404 // ROUTE NOT FOUND</span>
      </div>

      <h1
        className="gradient-text"
        style={{
          fontSize: 'clamp(4rem, 12vw, 8rem)',
          lineHeight: 1,
          marginBottom: '1rem',
          letterSpacing: '-0.04em',
        }}
      >
        404
      </h1>

      <p
        style={{
          maxWidth: '480px',
          color: 'var(--text-secondary)',
          fontSize: '1.05rem',
          marginBottom: '2rem',
          lineHeight: 1.6,
        }}
      >
        The page or project route you requested does not exist or has been moved.
      </p>

      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '12px 24px',
          borderRadius: '9999px',
          background: 'var(--gradient-main)',
          color: '#06060a',
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          fontSize: '0.88rem',
          letterSpacing: '0.04em',
        }}
      >
        <ArrowLeft size={16} />
        <span>BACK TO PORTFOLIO</span>
      </Link>
    </section>
  );
};

