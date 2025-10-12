import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Shield, Zap, Lock, Terminal } from "lucide-react";

const VPN = () => {
  const features = [
    {
      icon: Zap,
      title: "One-Line Setup",
      description: "Single command installation for quick deployment",
    },
    {
      icon: Shield,
      title: "Secure Configurations",
      description: "Industry-standard encryption and security protocols",
    },
    {
      icon: Lock,
      title: "Private & Anonymous",
      description: "Your data stays private with secure tunneling",
    },
    {
      icon: Terminal,
      title: "Windows Scripts",
      description: "Automated scripts for Windows environments",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              VPN Setup & Scripts
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Secure, automated VPN configurations for your infrastructure
            </p>
            <Button size="lg" asChild>
              <a
                href="https://vpn.luqhfzi.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit VPN Portal
                <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {features.map((feature, index) => (
              <Card key={index} className="bg-card">
                <CardContent className="p-6">
                  <feature.icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Setup Instructions */}
          <Card className="bg-card mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Quick Setup Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">
                  Windows Installation
                </h3>
                <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm">
                  <code>powershell -c "irm vpn.luqhfzi.com/setup.ps1 | iex"</code>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Run as Administrator for best results
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">
                  Linux Installation
                </h3>
                <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm">
                  <code>curl -fsSL vpn.luqhfzi.com/setup.sh | bash</code>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Works on Ubuntu, Debian, and CentOS
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">What's Included</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Automated VPN client installation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Pre-configured security settings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Connection profiles and documentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Post-installation support and troubleshooting</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <Card className="bg-secondary/30 border-primary/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">
                  Need Custom VPN Configuration?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Get a tailored VPN solution designed for your specific requirements
                </p>
                <Button size="lg" asChild>
                  <a href="#contact">Request Custom Setup</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VPN;
