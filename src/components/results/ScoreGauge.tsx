'use client';

import { useEffect, useState } from 'react';

interface ScoreGaugeProps {
  score: number;
}

function getScoreColor(score: number): string {
  if (score >= 90) return '#22c55e'; // green
  if (score >= 70) return '#3b82f6'; // blue
  if (score >= 50) return '#f59e0b'; // yellow
  return '#ef4444'; // red
}

function getScoreLabel(score: number): string {
  if (score >= 90) return 'Excellent';
  if (score >= 70) return 'Strong';
  if (score >= 50) return 'Moderate';
  if (score >= 30) return 'Weak';
  return 'Poor';
}

export function ScoreGauge({ score }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  // SVG arc: semicircle from 180° to 0°
  // SVG arc progress: animatedScore maps to stroke-dasharray

  return (
    <div className="flex flex-col items-center">
      <svg width="200" height="110" viewBox="0 0 200 110">
        {/* Track */}
        <path
          d={`M 10,100 A 90,90 0 0,1 190,100`}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Progress */}
        <path
          d={`M 10,100 A 90,90 0 0,1 190,100`}
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={`${(animatedScore / 100) * 283} 283`}
          style={{ transition: 'stroke-dasharray 1s ease-out' }}
        />
        {/* Score text */}
        <text x="100" y="90" textAnchor="middle" fontSize="36" fontWeight="700" fill={color}>
          {animatedScore}
        </text>
        <text x="100" y="108" textAnchor="middle" fontSize="12" fill="#6b7280">
          out of 100
        </text>
      </svg>
      <div className="mt-1 text-center">
        <span
          className="inline-block px-3 py-1 rounded-full text-sm font-semibold"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {label} ATS Match
        </span>
      </div>
    </div>
  );
}
