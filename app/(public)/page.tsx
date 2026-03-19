import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#2D1B69] flex items-center justify-center">
            <span className="text-white font-bold text-sm">J</span>
          </div>
          <span className="font-bold text-[#2D1B69] text-lg">JobGPT</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" className="text-[#2D1B69]">
              Sign In
            </Button>
          </Link>
          <Link href="/signup">
            <Button className="bg-[#2D1B69] hover:bg-[#3d2a8a] text-white">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32 max-w-4xl mx-auto">
        <Badge
          variant="outline"
          className="mb-6 border-[#00B4D8] text-[#00B4D8] bg-[#00B4D8]/5"
        >
          AI-powered job search
        </Badge>

        <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
          Land your dream job{" "}
          <span className="text-[#2D1B69]">with AI</span>
        </h1>

        <p className="text-xl text-gray-500 mb-10 max-w-2xl">
          Tailor your CV, beat ATS systems, ace interviews, and track every
          application — all in one intelligent workspace.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-[#2D1B69] hover:bg-[#3d2a8a] text-white px-8"
            >
              Get started free
            </Button>
          </Link>
          <Link href="/login">
            <Button
              size="lg"
              variant="outline"
              className="border-[#2D1B69] text-[#2D1B69] hover:bg-[#2D1B69]/5 px-8"
            >
              Sign in
            </Button>
          </Link>
        </div>
      </section>

      {/* Features grid */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Everything you need to get hired
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "ATS Check",
                desc: "Score your resume against any job description",
                color: "#2D1B69",
              },
              {
                title: "CV Tailor",
                desc: "Rewrite your CV to match the role perfectly",
                color: "#00B4D8",
              },
              {
                title: "Interview Coach",
                desc: "Practice with AI-generated interview questions",
                color: "#2D1B69",
              },
              {
                title: "LinkedIn Optimizer",
                desc: "Craft a compelling LinkedIn profile summary",
                color: "#00B4D8",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <div
                  className="w-10 h-10 rounded-lg mb-4"
                  style={{ backgroundColor: `${feature.color}20` }}
                />
                <h3
                  className="font-semibold text-gray-900 mb-2"
                  style={{ color: feature.color }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-sm text-gray-400 border-t border-gray-100">
        © {new Date().getFullYear()} JobGPT. All rights reserved.
      </footer>
    </main>
  );
}
