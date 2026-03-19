const steps = [
  {
    number: '1',
    title: 'Upload your resume',
    description: 'Upload your PDF resume. No account needed.',
  },
  {
    number: '2',
    title: 'Paste the job URL',
    description: 'Paste the job description URL from LinkedIn, Greenhouse, Lever, or any job board.',
  },
  {
    number: '3',
    title: 'Get your ATS score',
    description: 'See your score instantly with the exact keywords you need to add to get past the filter.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          How it works
        </h2>
        <p className="text-center text-gray-600 mb-12">Three steps. Thirty seconds. Zero fluff.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="w-12 h-12 bg-indigo-600 text-white text-xl font-bold rounded-full flex items-center justify-center mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
