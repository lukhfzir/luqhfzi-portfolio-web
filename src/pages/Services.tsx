import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock } from "lucide-react";

const Services = () => {
  const services = [
    {
      title: "VPN Setup & Scripts",
      description: "Secure VPN configurations with automated Windows scripts",
      benefits: [
        "One-line installation scripts",
        "Windows & Linux support",
        "Secure tunnel configurations",
      ],
      turnaround: "1-2 days",
      link: "/vpn",
    },
    {
      title: "Website Development & Deployment",
      description: "Modern, responsive websites from design to deployment",
      benefits: [
        "Custom responsive design",
        "Performance optimized",
        "SSL & hosting included",
      ],
      turnaround: "1-2 weeks",
      link: "/website",
    },
    {
      title: "Server & Network Administration",
      description: "Complete infrastructure management and optimization",
      benefits: [
        "24/7 monitoring setup",
        "Security hardening",
        "Performance tuning",
      ],
      turnaround: "Ongoing",
      link: "/computer-services",
    },
    {
      title: "Monitoring & ELK Setup",
      description: "Comprehensive logging and monitoring solutions",
      benefits: [
        "Elasticsearch configuration",
        "Custom dashboards",
        "Alert management",
      ],
      turnaround: "3-5 days",
      link: "/computer-services",
    },
    {
      title: "System Automation",
      description: "Automate deployments and network device configuration end-to-end",
      benefits: [
        "Auto deployment with Docker & GitHub Actions",
        "Network automation via Ansible & Netmiko",
        "Centralized dashboard with real-time logs",
      ],
      turnaround: "1-2 weeks",
      link: "/automation",
    },
    {
      title: "Business Email Setup (Gmail)",
      description: "Create, organize, and manage company email accounts for your team",
      benefits: [
        "Gmail account setup with naming conventions",
        "Department structure (sales, support, admin)",
        "Volume-based per-account pricing ($1.00–$1.99)",
      ],
      turnaround: "1-3 days",
      link: "/email-service",
    },
    {
      title: "IoT Project Development",
      description: "End-to-end smart device solutions with sensors, connectivity, and dashboards",
      benefits: [
        "Device integration and firmware setup",
        "Wi-Fi, MQTT, and cloud connectivity",
        "Real-time monitoring dashboard",
      ],
      turnaround: "1-4 weeks",
      link: "/iot-project",
    },
    {
      title: "Small-Business IT Support",
      description: "Reliable IT support for growing businesses",
      benefits: [
        "Help desk support",
        "Network troubleshooting",
        "System maintenance",
      ],
      turnaround: "As needed",
      link: "/computer-services",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Professional IT Services
          </h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive solutions for your infrastructure, networking, and development needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="bg-card hover:border-primary/50 transition-all">
              <CardHeader>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
                  <Clock className="h-4 w-4" />
                  <span>{service.turnaround}</span>
                </div>
                <Button className="w-full" asChild>
                  <a href="#contact">Get a Quote</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
