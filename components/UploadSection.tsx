'use client';

import { useRef, useState } from 'react';

interface Props {
    onAnalyze: (resumeFile: File, jdFile: File | null, jdText: string) => void;
    isLoading: boolean;
}

interface FileState {
    resume: File | null;
    jd: File | null;
}

export default function UploadSection({ onAnalyze, isLoading }: Props) {
    const [files, setFiles] = useState<FileState>({ resume: null, jd: null });
    const [jdText, setJdText] = useState('');
    const resumeRef = useRef<HTMLInputElement>(null);
    const jdRef = useRef<HTMLInputElement>(null);

    const handleFile = (type: 'resume' | 'jd', file: File | undefined) => {
        if (!file) return;
        setFiles(prev => ({ ...prev, [type]: file }));
    };

    const handleSubmit = () => {
        if (!files.resume) return alert('Please upload your resume.');
        if (!files.jd && !jdText.trim()) return alert('Please provide a job description.');
        onAnalyze(files.resume, files.jd, jdText);
    };

    const ACCEPTED = '.pdf,.docx,.txt,.md';

    return (
        <div style={{ animation: 'fadeUp 0.6s ease both' }}>
            {/* Hero */}
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <div style={{
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.7rem',
                    color: 'var(--accent)',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    marginBottom: '1rem'
                }}>
                    ⚡ Powered by Claude AI
                </div>
                <h1 style={{
                    fontFamily: 'Syne, sans-serif',
                    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.05,
                    marginBottom: '1rem'
                }}>
                    Match your resume<br />
                    to any <span style={{
                        background: 'linear-gradient(135deg, var(--accent), var(--accent3))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>job description</span>
                </h1>
                <p style={{ color: 'var(--muted)', fontSize: '1rem', fontWeight: 300, lineHeight: 1.7 }}>
                    Upload your resume and paste a job description.<br />
                    Get an instant match score, keyword analysis, and actionable suggestions.
                </p>
            </div>

            {/* Upload cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                {(['resume', 'jd'] as const).map((type, i) => (
                    <div
                        key={type}
                        onClick={() => (type === 'resume' ? resumeRef : jdRef).current?.click()}
                        style={{
                            background: 'var(--surface)',
                            border: `1px solid ${files[type] ? 'var(--accent3)' : 'var(--border)'}`,
                            borderRadius: 16,
                            padding: '2rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                        }}
                    >
                        <div style={{
                            fontFamily: 'DM Mono, monospace',
                            fontSize: '0.6rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: 'var(--muted)',
                            marginBottom: '0.6rem'
                        }}>
                            0{i + 1} — {type === 'resume' ? 'Input' : 'Target'}
                        </div>
                        <div style={{
                            fontFamily: 'Syne, sans-serif',
                            fontWeight: 700,
                            fontSize: '1.1rem',
                            marginBottom: '0.4rem'
                        }}>
                            {type === 'resume' ? 'Your Resume' : 'Job Description'}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '1.2rem', lineHeight: 1.6 }}>
                            {type === 'resume'
                                ? 'PDF, DOCX, TXT or MD format.'
                                : 'Upload a file or paste the JD below.'}
                        </div>

                        {files[type] ? (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                background: 'rgba(106,255,212,0.06)',
                                border: '1px solid rgba(106,255,212,0.2)',
                                borderRadius: 8,
                                padding: '0.6rem 0.8rem',
                                fontSize: '0.75rem',
                                color: 'var(--accent3)',
                                fontFamily: 'DM Mono, monospace',
                            }}>
                                ✓ &nbsp;{files[type]!.name}
                            </div>
                        ) : (
                            <div style={{
                                border: '1.5px dashed var(--border)',
                                borderRadius: 10,
                                padding: '1.2rem',
                                textAlign: 'center',
                                fontSize: '0.8rem',
                                color: 'var(--muted)'
                            }}>
                                <div style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>
                                    {type === 'resume' ? '📄' : '📋'}
                                </div>
                                <span style={{ color: 'var(--accent)' }}>Click to upload</span> or drag & drop
                            </div>
                        )}

                        <input
                            ref={type === 'resume' ? resumeRef : jdRef}
                            type="file"
                            accept={ACCEPTED}
                            style={{ display: 'none' }}
                            onChange={e => handleFile(type, e.target.files?.[0])}
                        />
                    </div>
                ))}
            </div>

            {/* JD textarea */}
            <div style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                padding: '1.8rem',
                marginBottom: '1.5rem'
            }}>
                <div style={{
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.65rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginBottom: '1rem'
                }}>
                    Or paste job description directly
                </div>
                <textarea
                    value={jdText}
                    onChange={e => setJdText(e.target.value)}
                    placeholder="Paste the full job description here..."
                    rows={5}
                    style={{
                        width: '100%',
                        background: 'var(--surface2)',
                        border: '1px solid var(--border)',
                        borderRadius: 10,
                        color: 'var(--text)',
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: '0.88rem',
                        lineHeight: 1.7,
                        padding: '1rem',
                        resize: 'vertical',
                        outline: 'none',
                    }}
                />
            </div>

            {/* Submit */}
            <button
                onClick={handleSubmit}
                disabled={isLoading}
                style={{
                    width: '100%',
                    padding: '1rem 2rem',
                    background: isLoading ? 'var(--border)' : 'var(--accent)',
                    color: 'white',
                    border: 'none',
                    borderRadius: 12,
                    fontFamily: 'Syne, sans-serif',
                    fontSize: '1rem',
                    fontWeight: 700,
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s',
                }}
            >
                {isLoading ? 'Analyzing...' : 'Analyze Match →'}
            </button>

            <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}