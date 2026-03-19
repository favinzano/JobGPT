export function SocialProof() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gray-500 text-sm uppercase font-medium tracking-wide mb-8">
          Trusted by job seekers at
        </p>
        <div className="flex flex-wrap justify-center gap-8 items-center mb-16 text-gray-400 font-semibold text-lg">
          {['Google', 'Meta', 'Amazon', 'Microsoft', 'Stripe', 'OpenAI'].map((company) => (
            <span key={company}>{company}</span>
          ))}
        </div>
        <div className="bg-indigo-50 rounded-2xl p-8">
          <div className="text-4xl font-bold text-indigo-600 mb-2">500+</div>
          <div className="text-gray-700 font-medium">free scans completed</div>
          <div className="text-gray-500 text-sm mt-1">Average score improvement: +24 points</div>
        </div>
      </div>
    </section>
  );
}
