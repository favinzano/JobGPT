import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileSearch,
  FileEdit,
  MessageSquare,
  Linkedin,
  DollarSign,
  Users,
  Globe,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const modules = [
  {
    title: "ATS Check",
    description: "Score your resume against any job description instantly.",
    icon: FileSearch,
    href: "/dashboard/ats-check",
    color: "#2D1B69",
    badge: "Popular",
  },
  {
    title: "CV Tailor",
    description: "Rewrite your CV to match the role and pass screening.",
    icon: FileEdit,
    href: "/dashboard/cv-tailor",
    color: "#00B4D8",
    badge: null,
  },
  {
    title: "Interview Coach",
    description: "Practice with AI-powered mock interview questions.",
    icon: MessageSquare,
    href: "/dashboard/interview",
    color: "#2D1B69",
    badge: null,
  },
  {
    title: "LinkedIn Optimizer",
    description: "Craft a compelling LinkedIn summary and headline.",
    icon: Linkedin,
    href: "/dashboard/linkedin",
    color: "#00B4D8",
    badge: null,
  },
  {
    title: "Offers & Negotiation",
    description: "Analyze offer letters and get negotiation scripts.",
    icon: DollarSign,
    href: "/dashboard/offers",
    color: "#2D1B69",
    badge: null,
  },
  {
    title: "Networking",
    description: "Draft cold outreach emails and connection requests.",
    icon: Users,
    href: "/dashboard/networking",
    color: "#00B4D8",
    badge: null,
  },
  {
    title: "Portfolio Builder",
    description: "Generate a project portfolio tailored to the role.",
    icon: Globe,
    href: "/dashboard/portfolio",
    color: "#2D1B69",
    badge: "New",
  },
];

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const firstName = user?.email?.split("@")[0] ?? "there";

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {firstName} 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Your AI-powered job search workspace. What would you like to work on?
        </p>
      </div>

      {/* Modules grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <Link key={mod.href} href={mod.href} className="group block">
              <Card className="h-full transition-shadow hover:shadow-md border-gray-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-2"
                      style={{ backgroundColor: `${mod.color}15` }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: mod.color }}
                      />
                    </div>
                    {mod.badge && (
                      <Badge
                        variant="outline"
                        className="text-xs"
                        style={{
                          borderColor: mod.color,
                          color: mod.color,
                        }}
                      >
                        {mod.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-base">{mod.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {mod.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div
                    className="flex items-center gap-1 text-sm font-medium transition-gap group-hover:gap-2"
                    style={{ color: mod.color }}
                  >
                    Get started
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
