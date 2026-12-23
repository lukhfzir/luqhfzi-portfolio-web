import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Zap, Palette, Shield } from "lucide-react";

const Website = () => {
  const pricingTiers = [
    {
      name: "Basic",
      price: "$499",
      features: [
        "Up to 5 pages",
        "Responsive design",
        "Basic SEO setup",
        "Contact form",
        "1 month support",
      ],
    },
    {
      name: "Standard",
      price: "$999",
      popular: true,
      features: [
        "Up to 10 pages",
        "Custom design",
        "Advanced SEO",
        "CMS integration",
        "SSL certificate",
        "3 months support",
      ],
    },
    {
      name: "Pro",
      price: "$1,999",
      features: [
        "Unlimited pages",
        "Premium design",
        "Full SEO package",
        "E-commerce ready",
        "Performance optimization",
        "6 months support",
        "Priority updates",
      ],
    },
  ];

  const services = [
    {
      icon: Palette,
      title: "Custom Design",
      description: "Unique, brand-aligned designs that stand out",
    },
    {
      icon: Zap,
      title: "Fast Performance",
      description: "Optimized for speed and user experience",
    },
    {
      icon: Shield,
      title: "Secure Hosting",
      description: "SSL certificates and secure deployment included",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Website Development
            </h1>
            <p className="text-xl text-muted-foreground">
              Modern, responsive websites from design to deployment
            </p>
          </div>

          {/* Services */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="bg-card text-center">
                <CardContent className="p-6">
                  <service.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pricing Tiers */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Pricing Packages</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {pricingTiers.map((tier, index) => (
                <Card
                  key={index}
                  className={`bg-card flex flex-col h-full ${
                    tier.popular ? "border-primary shadow-lg" : ""
                  }`}
                >
                  <CardHeader>
                    {tier.popular && (
                      <div className="text-primary text-sm font-semibold mb-2">
                        MOST POPULAR
                      </div>
                    )}
                    <CardTitle className="text-2xl">{tier.name}</CardTitle>
                    <div className="text-4xl font-bold text-primary mt-2">
                      {tier.price}
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-1">
                    <ul className="space-y-3 mb-6 flex-1">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full mt-auto"
                      variant={tier.popular ? "default" : "outline"}
                      asChild
                    >
                      <a href="#contact">Get Started</a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Case Studies */}
          <div>
            <h2 className="text-3xl font-bold text-center mb-12">Recent Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "E-commerce Store",
                  description: "Full-featured online store with payment integration",
                  tech: "React, Stripe, Node.js",
                },
                {
                  title: "Corporate Website",
                  description: "Professional multi-page site with CMS",
                  tech: "WordPress, Custom Theme",
                },
                {
                  title: "Portfolio Site",
                  description: "Modern portfolio with dynamic project showcase",
                  tech: "Next.js, Tailwind CSS",
                },
                {
                  title: "SaaS Landing Page",
                  description: "High-converting landing page with analytics",
                  tech: "React, TypeScript, Vercel",
                },
              ].map((project, index) => (
                <Card key={index} className="bg-card">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-muted-foreground mb-3">{project.description}</p>
                    <div className="text-sm text-primary font-medium">{project.tech}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Website;
