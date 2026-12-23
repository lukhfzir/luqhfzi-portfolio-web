import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Code, Monitor, Network, Server } from "lucide-react";

const Home = () => {
  const highlights = [
    {
      icon: Network,
      label: "Campus network support",
      value: "About 222 devices at Hospital Sungai Buloh",
    },
    {
      icon: Monitor,
      label: "NetDash",
      value: "Console for about 150 Cisco switches, developed with AI assistance",
    },
    {
      icon: Code,
      label: "Ansible deployment",
      value: "Cut server setup time by 80%",
    },
    {
      icon: Server,
      label: "Self-hosted platform",
      value: "Cloudflare Tunnel and rsync backups",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center motion-safe:animate-fade-in">
            <p className="mb-4 font-medium text-muted-foreground">Lukman Hafizi</p>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Network Support Engineer
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Cisco and H3C switching, Python network automation, Ansible, and Linux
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
      <section className="py-16 bg-background-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-foreground/90 leading-relaxed">
              I support the campus network at Hospital Sungai Buloh through CET Development.
              I also take on freelance work in networking, Linux administration, and web development.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {highlights.map((item) => (
              <Card key={item.label} className="bg-gradient-card border-card-border shadow-sm">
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
      <section className="py-16 bg-background-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What I Offer</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                title: "VPN Setup & Scripts",
                description: "Secure, automated VPN configurations for Windows and Linux",
                link: "/vpn",
              },
              {
                title: "Website Development and Hosting",
                description: "Website development, deployment, and maintenance",
                link: "/website",
              },
              {
                title: "Server Administration",
                description: "Linux server administration and monitoring",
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
