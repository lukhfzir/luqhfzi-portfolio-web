import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Award, Code, Server, Shield } from "lucide-react";

const Home = () => {
  const highlights = [
    {
      icon: Award,
      label: "Certified",
      value: "CCNP • CCNA",
    },
    {
      icon: Server,
      label: "Infrastructure",
      value: "VMware • Ubuntu",
    },
    {
      icon: Code,
      label: "Monitoring",
      value: "Elasticsearch • ELK",
    },
    {
      icon: Shield,
      label: "Security",
      value: "VPN • Networking",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Hi — I'm Luqhfzi
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              DevOps • Networking • VPN & Web Services
            </p>
            <Button size="lg" asChild className="text-lg px-8 py-6">
              <a href="#contact">
                Work With Me
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-foreground/90 leading-relaxed">
              Experienced DevOps and network engineer specializing in secure VPN setups, 
              server infrastructure, and web services. Available for freelance projects 
              and internship opportunities with expertise in automation, monitoring, and system administration.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {highlights.map((item, index) => (
              <Card key={index} className="bg-card hover:bg-card/80 transition-colors border-border">
                <CardContent className="p-6 text-center">
                  <item.icon className="h-8 w-8 text-primary mx-auto mb-4" />
                  <div className="text-sm text-muted-foreground mb-2">{item.label}</div>
                  <div className="font-semibold text-foreground">{item.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Services Preview */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What I Offer</h2>
            <p className="text-muted-foreground">
              Professional IT services tailored to your needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                title: "VPN Setup & Scripts",
                description: "Secure, automated VPN configurations for Windows and Linux",
                link: "/vpn",
              },
              {
                title: "Website Development",
                description: "Modern, responsive websites with deployment included",
                link: "/website",
              },
              {
                title: "Server Administration",
                description: "Complete server management and monitoring solutions",
                link: "/computer-services",
              },
            ].map((service, index) => (
              <Card key={index} className="bg-card hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Button variant="outline" size="sm" asChild>
                    <Link to={service.link}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
