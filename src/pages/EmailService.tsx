import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Mail, Users, Building2, Briefcase } from "lucide-react";

const EmailService = () => {
  const features = [
    {
      icon: Mail,
      title: "Email Account Setup",
      points: [
        "Create company email accounts using Gmail",
        "Set naming conventions (e.g. name_company@gmail.com)",
        "Organize accounts for teams",
      ],
    },
    {
      icon: Users,
      title: "Team Organization",
      points: [
        "Department-based structure (sales, support, admin)",
        "Role-based naming standards",
        "Centralized account inventory",
      ],
    },
    {
      icon: Briefcase,
      title: "Account Management",
      points: [
        "Recovery info & security setup",
        "Password handover documentation",
        "Ongoing account maintenance",
      ],
    },
  ];

  const packages = [
    {
      name: "1 – 9 Accounts",
      price: "$1.99",
      unit: "/account",
      accent: "border-green-500/40",
      dot: "bg-green-500",
      features: [
        "Per-account pricing",
        "Basic setup",
        "Standard naming structure",
      ],
    },
    {
      name: "10 – 99 Accounts",
      price: "$1.50",
      unit: "/account",
      accent: "border-blue-500/40",
      dot: "bg-blue-500",
      features: [
        "Per-account pricing",
        "Organized team structure",
        "Department setup (sales, support, admin)",
      ],
    },
    {
      name: "100 – 999 Accounts",
      price: "$1.00",
      unit: "/account",
      accent: "border-purple-500/40",
      dot: "bg-purple-500",
      features: [
        "Per-account pricing",
        "Full company setup",
        "Admin configuration",
        "Structured organization",
      ],
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm text-muted-foreground mb-6">
            <Building2 className="h-4 w-4" />
            Business Email Setup & Account Management
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Professional Business Email Setup for Your Team
          </h1>
          <p className="text-xl text-muted-foreground">
            We create, organize, and manage company email accounts so your team
            is ready to work—fast and properly structured.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <a href="#contact">Get Started</a>
            </Button>
          </div>
        </div>

        {/* What we offer */}
        <div className="max-w-6xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-center mb-10">What You Get</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <Card key={i} className="bg-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <f.icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-xl">{f.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {f.points.map((p, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{p}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">Simple Pricing</h2>
          <p className="text-center text-muted-foreground mb-10">
            Pay per account — the more you need, the less you pay per account
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((p, i) => (
              <Card key={i} className={`bg-card border-2 flex flex-col h-full ${p.accent}`}>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`h-3 w-3 rounded-full ${p.dot}`} />
                    <CardTitle className="text-lg">{p.name}</CardTitle>
                  </div>
                  <div className="text-4xl font-extrabold">{p.price}<span className="text-lg font-medium text-muted-foreground">{p.unit}</span></div>
                </CardHeader>
                <CardContent className="flex flex-col gap-3 flex-1">
                  {p.features.map((f, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{f}</span>
                    </div>
                  ))}
                  <Button className="w-full mt-auto" asChild>
                    <a href="#contact">Choose Plan</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailService;
