import { Card } from '@/components/ui/Card';

export default function ResultsLoading() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8">
        <Card className="animate-pulse">
          <div className="h-40 bg-gray-100 rounded-lg mb-4" />
          <div className="h-4 bg-gray-100 rounded w-2/3 mx-auto" />
        </Card>
        <div className="space-y-4">
          <Card className="animate-pulse">
            <div className="h-4 bg-gray-100 rounded w-1/3 mb-4" />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-gray-100 rounded-lg" />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
