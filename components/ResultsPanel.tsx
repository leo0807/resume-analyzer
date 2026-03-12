'use client';

import { useEffect, useRef } from 'react';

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

interface Props {
    result: AnalysisResult;
    onReset: () => void;
}

export default function ResultsPanel({ result, onReset }: Props) {
    const circleRef = useRef<SVGCircleElement>(null);
    const scoreRef = useRef<HTMLDivElement>(null);

    const circumference = 314;

    useEffect(() => {
        // Animate score ring
        if (circleRef.current) {
            const offset = circumference - (result.score / 100) * circumference;
            setTimeout(() => {
                circleRef.current!.style.strokeDashoffset = String(offset);
            }, 100);
        }

        // Animate score number
        if (scoreRef.current) {
            let start = 0;
            const duration = 1200;
            const startTime = performance.now();
            const animate = (now: number) => {
                const progress = Math.min((now - startTime) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                start = Math.round(ease * result.score);
                if (scoreRef.current) scoreRef.current.textContent = `${start}%`;
                if (progress < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
        }
    }, [result.score]);

    const breakdownItems = [
        { label: 'Skills Match', value: result.breakdown.skills, color: '#7c6aff' },
        { label: 'Experience', value: result.breakdown.experience, color: '#6affd4' },
        { label: 'Keywords', value: result.breakdown.keywords, color: '#ff6a6a' },
        { label: 'Role Alignment', value: result.breakdown.alignment, color: '#ffd96a' },
    ];

    const scoreColor = result.score >= 75 ? '#6affd4' : result.score >= 50 ? '#ffd96a' : '#ff6a6a';

    return (
        <div style={{ animation: 'fadeUp 0.5s ease both' }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '2rem',
                paddingBottom: '1.5rem',
                borderBottom: '1px solid var(--border)'
            }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.4rem', fontWeight: 700 }}>
                    Analysis Complete
                </div>
                <button
                    onClick={onReset}
                    style={{
                        background: 'transparent',
                        border: '1px solid var(--border)',
                        color: 'var(--muted)',
                        padding: '0.5rem 1.2rem',
                        borderRadius: 8,
                        fontFamily: 'DM Mono, monospace',
                        fontSize: '0.72rem',
                        letterSpacing: '0.06em',
                        cursor: 'pointer',
                    }}
                >
                    ← New Analysis
                </button>
            </div>

            {/* Score */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                gap: '3rem',
                alignItems: 'center',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                padding: '2.5rem',
                marginBottom: '1.5rem'
            }}>
                {/* Ring */}
                <div style={{ position: 'relative', width: 120, height: 120, flexShrink: 0 }}>
                    <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
                        <defs>
                            <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#7c6aff" />
                                <stop offset="100%" stopColor="#6affd4" />
                            </linearGradient>
                        </defs>
                        <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="6" />
                        <circle
                            ref={circleRef}
                            cx="60" cy="60" r="50"
                            fill="none"
                            stroke="url(#scoreGrad)"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={circumference}
                            style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                        />
                    </svg>
                    <div style={{
                        position: 'absolute', inset: 0,
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div
                            ref={scoreRef}
                            style={{
                                fontFamily: 'Syne, sans-serif',
                                fontSize: '1.8rem',
                                fontWeight: 800,
                                lineHeight: 1,
                                color: scoreColor
                            }}
                        >
                            0%
                        </div>
                        <div style={{
                            fontFamily: 'DM Mono, monospace',
                            fontSize: '0.55rem',
                            color: 'var(--muted)',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            marginTop: 2
                        }}>
                            Match
                        </div>
                    </div>
                </div>

                {/* Breakdown bars */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                    {breakdownItems.map((item, i) => (
                        <div key={i}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: '0.75rem',
                                color: 'var(--muted)',
                                marginBottom: '0.4rem'
                            }}>
                                {item.label}
                                <span style={{ color: 'var(--text)', fontWeight: 500 }}>{item.value}%</span>
                            </div>
                            <div style={{
                                height: 4,
                                background: 'var(--border)',
                                borderRadius: 100,
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '100%',
                                    borderRadius: 100,
                                    background: item.color,
                                    width: 0,
                                    transition: `width 1s ${0.3 + i * 0.1}s ease`,
                                }}
                                    ref={el => {
                                        if (el) setTimeout(() => { el.style.width = `${item.value}%`; }, 100);
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Matched keywords */}
            <SectionCard label="Matched Keywords">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {result.matched_keywords.map((kw, i) => (
                        <Tag key={i} label={kw} type="matched" delay={i * 0.05} />
                    ))}
                </div>
            </SectionCard>

            {/* Missing keywords */}
            <SectionCard label="Missing Keywords">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {result.missing_keywords.map((kw, i) => (
                        <Tag key={i} label={kw} type="missing" delay={i * 0.05} />
                    ))}
                </div>
            </SectionCard>

            {/* Suggestions */}
            <SectionCard label="Improvement Suggestions">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {result.suggestions.map((s, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '24px 1fr',
                                gap: '0.8rem',
                                alignItems: 'start',
                                background: 'var(--surface2)',
                                borderRadius: 8,
                                padding: '0.8rem',
                                fontSize: '0.85rem',
                                lineHeight: 1.6,
                                animation: `fadeUp 0.4s ${0.1 + i * 0.08}s ease both`,
                                opacity: 0,
                            }}
                        >
                            <div style={{
                                fontFamily: 'DM Mono, monospace',
                                fontSize: '0.65rem',
                                color: 'var(--accent)',
                                background: 'rgba(124,106,255,0.1)',
                                borderRadius: 4,
                                width: 24, height: 24,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                flexShrink: 0,
                            }}>
                                {String(i + 1).padStart(2, '0')}
                            </div>
                            <div>{s}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}

function SectionCard({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '1.8rem',
            marginBottom: '1.2rem',
        }}>
            <div style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '0.65rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
            }}>
                {label}
                <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>
            {children}
        </div>
    );
}

function Tag({ label, type, delay }: { label: string; type: 'matched' | 'missing'; delay: number }) {
    const isMatched = type === 'matched';
    return (
        <span style={{
            padding: '0.3rem 0.75rem',
            borderRadius: 100,
            fontSize: '0.78rem',
            fontFamily: 'DM Mono, monospace',
            border: `1px solid ${isMatched ? 'rgba(106,255,212,0.3)' : 'rgba(255,106,106,0.3)'}`,
            background: isMatched ? 'rgba(106,255,212,0.08)' : 'rgba(255,106,106,0.08)',
            color: isMatched ? 'var(--accent3)' : 'var(--accent2)',
            animation: `fadeUp 0.3s ${delay}s ease both`,
            opacity: 0,
        }}>
            {label}
        </span>
    );
}