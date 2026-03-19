'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ResumeUpload } from './ResumeUpload';
import { JdUrlInput } from './JdUrlInput';
import { Spinner } from '@/components/ui/Spinner';
import { posthog } from '@/lib/posthog';
import type { ScanStep } from '@/types';

export function ScanWizard() {
  const router = useRouter();
  const [step, setStep] = useState<ScanStep>('upload');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleFileSelected(file: File) {
    setResumeFile(file);
    posthog.capture('resume_uploaded');
    setStep('jd');
  }

  async function handleJdSubmit(jdUrl: string, jdText: string) {
    if (!resumeFile) return;

    setError(null);
    setStep('analyzing');
    posthog.capture('jd_url_submitted');
    posthog.capture('scan_started');

    const formData = new FormData();
    formData.append('resume', resumeFile);
    formData.append('jd_url', jdUrl);
    formData.append('jd_text', jdText);

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        posthog.capture('scan_failed', { error_type: 'api_error' });
        setError(data.error || 'Something went wrong. Please try again.');
        setStep('jd');
        return;
      }

      posthog.capture('scan_completed', {
        score: data.result.score,
        ats_type: data.result.ats_type,
      });

      router.push(`/results?id=${data.scan_id}`);
    } catch {
      posthog.capture('scan_failed', { error_type: 'network_error' });
      setError('Network error. Please check your connection and try again.');
      setStep('jd');
    }
  }

  if (step === 'analyzing') {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Spinner size="lg" className="mb-6" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Analyzing your resume...</h2>
        <p className="text-gray-500">This takes 10–20 seconds. Hang tight.</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-8">
        <div className={`flex items-center gap-2 text-sm font-medium ${step === 'upload' ? 'text-indigo-600' : 'text-green-600'}`}>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 'upload' ? 'bg-indigo-600 text-white' : 'bg-green-500 text-white'}`}>
            {step === 'upload' ? '1' : '✓'}
          </div>
          Upload resume
        </div>
        <div className="flex-1 h-px bg-gray-200" />
        <div className={`flex items-center gap-2 text-sm font-medium ${step === 'jd' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 'jd' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
            2
          </div>
          Job description
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {step === 'upload' && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload your resume</h2>
          <p className="text-gray-500 mb-6">PDF format only. Your file is never stored longer than needed.</p>
          <ResumeUpload onFileSelected={handleFileSelected} />
        </div>
      )}

      {step === 'jd' && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Paste the job URL</h2>
          <p className="text-gray-500 mb-6">
            Resume ready:{' '}
            <span className="font-medium text-gray-700">{resumeFile?.name}</span>
            {' · '}
            <button onClick={() => setStep('upload')} className="text-indigo-600 hover:underline text-sm">
              Change
            </button>
          </p>
          <JdUrlInput onSubmit={handleJdSubmit} />
        </div>
      )}
    </div>
  );
}
