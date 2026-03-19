import { ScanWizard } from '@/components/scan/ScanWizard';

export const metadata = {
  title: 'Scan Your Resume — JobGPT',
  description: 'Upload your resume and paste a job description URL to get your ATS score.',
};

export default function ScanPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Scan your resume</h1>
        <p className="text-gray-500">No account needed. Results in 30 seconds.</p>
      </div>
      <ScanWizard />
    </main>
  );
}
