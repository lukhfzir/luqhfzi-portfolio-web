import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Server, Activity, HardDrive, Network } from "lucide-react";

const ComputerServices = () => {
  const services = [
    {
      icon: Server,
      title: "Server Administration",
      description: "Complete server management, updates, and security",
    },
    {
      icon: Activity,
      title: "System Monitoring",
      description: "24/7 monitoring with ELK stack and alerting",
    },
    {
      icon: HardDrive,
      title: "Backup Solutions",
      description: "Automated backup systems and disaster recovery",
    },
    {
      icon: Network,
      title: "Network Management",
      description: "Infrastructure design, implementation, and optimization",
    },
  ];

  const pricingTiers = [
    {
      name: "Basic",
      price: "$299/mo",
      features: [
        "Single server management",
        "Basic monitoring setup",
        "Monthly maintenance",
        "Email support",
      ],
    },
    {
      name: "Standard",
      price: "$599/mo",
      popular: true,
      features: [
        "Up to 5 servers",
        "Advanced monitoring",
        "Weekly maintenance",
        "24/7 support",
        "Backup management",
      ],
    },
    {
      name: "Pro",
      price: "$999/mo",
      features: [
        "Unlimited servers",
        "Full ELK stack",
        "Daily maintenance",
        "Priority support",
        "Custom dashboards",
        "Performance tuning",
      ],
    },
  ];

  const caseStudies = [
    {
      title: "Enterprise Monitoring Setup",
      description: "Deployed ELK stack for 50+ servers with custom dashboards",
      results: "99.9% uptime, 60% faster incident response",
    },
    {
      title: "Cloud Migration",
      description: "Migrated legacy infrastructure to modern cloud platform",
      results: "40% cost reduction, improved scalability",
    },
    {
      title: "Network Redesign",
      description: "Redesigned network architecture for growing startup",
      results: "10x faster speeds, enhanced security",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Computer & Server Services
            </h1>
            <p className="text-xl text-muted-foreground">
              Professional infrastructure management and IT support
            </p>
          </div>

          {/* Services Overview */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="bg-card text-center">
                <CardContent className="p-6">
                  <service.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h3 className="font-bold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pricing Tiers */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Service Plans</h2>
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

          {/* Deliverables */}
          <Card className="bg-card mb-16">
            <CardHeader>
              <CardTitle className="text-2xl">What You Get</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold mb-3 text-primary">Server Administration</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• OS installation and configuration</li>
                    <li>• Security hardening and patches</li>
                    <li>• Performance optimization</li>
                    <li>• User and permission management</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-3 text-primary">Monitoring Setup</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• ELK stack deployment</li>
                    <li>• Custom dashboards</li>
                    <li>• Alert configuration</li>
                    <li>• Log aggregation</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-3 text-primary">Network Services</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Network design and planning</li>
                    <li>• Router/switch configuration</li>
                    <li>• VPN implementation</li>
                    <li>• Firewall management</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-3 text-primary">Support & Maintenance</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Regular system updates</li>
                    <li>• Incident response</li>
                    <li>• Documentation</li>
                    <li>• Training and knowledge transfer</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Case Studies */}
          <div>
            <h2 className="text-3xl font-bold text-center mb-12">Success Stories</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {caseStudies.map((study, index) => (
                <Card key={index} className="bg-card">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{study.title}</h3>
                    <p className="text-muted-foreground mb-4">{study.description}</p>
                    <div className="text-sm font-semibold text-primary">
                      {study.results}
                    </div>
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

export default ComputerServices;
