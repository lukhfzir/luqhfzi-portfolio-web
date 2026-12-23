import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import EbookCard from "@/components/EbookCard";
import {
  ArrowRight,
  Bot,
  Cpu,
  ExternalLink,
  Globe,
  Mail,
  Monitor,
  Package,
  ShieldCheck,
  Wifi,
} from "lucide-react";

const QUOTE_HREF = "mailto:lukhfzi@gmail.com?subject=Quote%20request";

const services = [
  { icon: Globe, title: "Websites and hosting", text: "Design, build, host and maintain your website.", link: "/website" },
  { icon: Wifi, title: "Network and Wi-Fi setup", text: "Switches, access points and server administration.", link: "/services" },
  { icon: Monitor, title: "Computer servicing", text: "Servers, computers, monitoring and IT support plans.", link: "/computer-services" },
  { icon: ShieldCheck, title: "VPN setup", text: "Secure VPN configuration for Windows and Linux.", link: "/vpn" },
  { icon: Bot, title: "Automation", text: "Scripts and playbooks that remove repeat work.", link: "/automation" },
  { icon: Mail, title: "Business email", text: "Company email accounts set up for your team.", link: "/email-service" },
  { icon: Cpu, title: "IoT projects", text: "Sensors, connectivity and a live dashboard.", link: "/iot-project" },
  { icon: Package, title: "Digital products", text: "Scripts and templates in my Etsy shop.", link: "/etsy" },
];

const steps = [
  { title: "Contact", text: "Tell me what you need by email." },
  { title: "Quote", text: "I reply with a clear scope and price." },
  { title: "Build or set up", text: "I do the work and keep you updated." },
  { title: "Support", text: "I stay available after the job is done." },
];

const trust = [
  "I work with campus networks every day, so I know how networks fail and how to fix them.",
  "My Ansible playbooks cut server setup time by 80%.",
  "I run my own self-hosted platform with daily, weekly and monthly backups.",
  "I build live websites and tools, and I tell you when AI assistance was used.",
];

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center motion-safe:animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              IT, network and web services for small businesses and individuals in Selangor
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground mb-8">
              Websites and hosting, network and Wi-Fi setup, computer servicing, VPN and automation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild className="text-lg px-8 py-6">
                <a href={QUOTE_HREF}>
                  Get a quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6">
                <Link to="/services">See services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {services.map((s) => (
              <Link key={s.link} to={s.link} className="block h-full">
                <Card className="bg-card hover:border-primary/50 transition-colors h-full">
                  <CardContent className="p-6">
                    <s.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.text}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent work */}
      <section className="py-16 bg-background-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Recent work</h2>
          <p className="text-center text-muted-foreground mb-12">Live projects you can open and try.</p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="bg-card flex flex-col h-full">
              <CardContent className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-2">Kad Kahwin Digital</h3>
                <p className="text-muted-foreground mb-4 flex-1">
                  A wedding e-card site. Couples design a card, collect RSVPs and receive guest photos.
                  Developed with AI assistance.
                </p>
                <Button variant="outline" size="sm" asChild className="self-start">
                  <a href="https://wedding.luqhfzi.com" target="_blank" rel="noopener noreferrer">
                    Open site
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-card flex flex-col h-full">
              <CardContent className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-2">More projects</h3>
                <p className="text-muted-foreground mb-4 flex-1">
                  Network tools, monitoring, a self-hosted platform and a local AI lab, shown as illustrations.
                </p>
                <Button variant="outline" size="sm" asChild className="self-start">
                  <Link to="/gallery">
                    See all work
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Picture book */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <EbookCard />
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">How it works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {steps.map((s, i) => (
              <Card key={s.title} className="bg-card text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">{i + 1}</div>
                  <h3 className="font-bold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why work with me */}
      <section className="py-16 bg-background-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Why work with me</h2>
          <ul className="max-w-2xl mx-auto space-y-3 mb-6">
            {trust.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-primary flex-shrink-0" aria-hidden="true" />
                <span className="text-foreground/90">{t}</span>
              </li>
            ))}
          </ul>
          <p className="text-center text-muted-foreground">
            Want the full background?{" "}
            <a
              href="https://profile.luqhfzi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4"
            >
              Read my CV at profile.luqhfzi.com
            </a>
          </p>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a quote?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Tell me what you need and I will reply with a clear scope and price.
            </p>
            <Button size="lg" asChild className="text-lg px-8 py-6">
              <a href={QUOTE_HREF}>
                <Mail className="mr-2 h-5 w-5" />
                lukhfzi@gmail.com
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
