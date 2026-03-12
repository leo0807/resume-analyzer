'use client';

import { useState } from 'react';
import UploadSection from '@/components/UploadSection';
import ResultsPanel from '@/components/ResultsPanel';

type AppState = 'idle' | 'loading' | 'result' | 'error';

interface AnalysisResult {
  score: number;
  breakdown: {
    skills: number;
    experience: number;
    keywords: number;
    alignment: number;
  };
  matched_keywords: string[];
  missing_keywords: string[];
  suggestions: string[];
}

export default function Home() {
  const [state, setState] = useState<AppState>('idle');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (resumeFile: File, jdFile: File | null, jdText: string) => {
    setState('loading');
    setError('');

    try {
      const formData = new FormData();
      formData.append('resume', resumeFile);
      if (jdFile) formData.append('jdFile', jdFile);
      if (jdText) formData.append('jdText', jdText);

      const res = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Analysis failed');
      }

      const data = await res.json();
      setResult(data);
      setState('result');

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setResult(null);
    setError('');
  };

  return (
    <main style={{ position: 'relative', zIndex: 1 }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0,
        background: `
          radial-gradient(ellipse 60% 40% at 10% 20%, rgba(124,106,255,0.08) 0%, transparent 60%),
          radial-gradient(ellipse 50% 50% at 90% 80%, rgba(106,255,212,0.05) 0%, transparent 60%)
        `,
        pointerEvents: 'none', zIndex: 0
      }} />

      <div style={{
        maxWidth: 900,
        margin: '0 auto',
        padding: '0 2rem',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Header */}
        <header style={{
          padding: '2rem 0 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border)',
          marginBottom: '4rem',
        }}>
          <div style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: '1.3rem',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}>
            <div style={{
              width: 8, height: 8,
              background: 'var(--accent)',
              borderRadius: '50%',
              animation: 'pulse 2s ease-in-out infinite',
            }} />
            ResumeAI
          </div>
          <div style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: '0.65rem',
            padding: '0.25rem 0.75rem',
            border: '1px solid var(--border)',
            borderRadius: 100,
            color: 'var(--muted)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>
            v1.0 · beta
          </div>
        </header>

        {/* States */}
        {(state === 'idle' || state === 'error') && (
          <>
            <UploadSection onAnalyze={handleAnalyze} isLoading={false} />
            {state === 'error' && (
              <div style={{
                marginTop: '1rem',
                padding: '1rem',
                background: 'rgba(255,106,106,0.08)',
                border: '1px solid rgba(255,106,106,0.3)',
                borderRadius: 10,
                color: 'var(--accent2)',
                fontFamily: 'DM Mono, monospace',
                fontSize: '0.8rem',
              }}>
                ⚠ {error}
              </div>
            )}
          </>
        )}

        {state === 'loading' && (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <div style={{
              width: 48, height: 48,
              border: '2px solid var(--border)',
              borderTopColor: 'var(--accent)',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              margin: '0 auto 1.5rem',
            }} />
            <div style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.75rem',
              color: 'var(--muted)',
              letterSpacing: '0.08em',
            }}>
              Analyzing your resume...
            </div>
          </div>
        )}

        {state === 'result' && result && (
          <ResultsPanel result={result} onReset={handleReset} />
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}