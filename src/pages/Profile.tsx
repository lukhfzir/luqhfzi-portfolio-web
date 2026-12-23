import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Mail } from "lucide-react";

const helpWith = [
  "Websites and hosting",
  "Network and Wi-Fi setup",
  "Computer and server servicing",
  "VPN setup",
  "Automation scripts",
  "Business email setup",
];

const Profile = () => {
  return (
    <div className="min-h-screen py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 motion-safe:animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About</h1>
            <p className="text-xl text-muted-foreground">Lukman Hafizi, freelance IT and web services</p>
          </div>

          <Card className="bg-gradient-card border-card-border shadow-sm mb-8">
            <CardContent className="p-8">
              <p className="text-foreground/90 leading-relaxed mb-6">
                I am a network engineer based in Selangor. I look after a large campus network every
                day, and I take on freelance jobs for small businesses and individuals. I build and
                host websites, set up networks and servers, and automate repeat work.
              </p>
              <h2 className="text-xl font-bold mb-3">I can help with</h2>
              <ul className="grid sm:grid-cols-2 gap-2 mb-2">
                {helpWith.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-foreground/90">
                    <span className="mt-2 h-2 w-2 rounded-full bg-primary flex-shrink-0" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <a href="mailto:lukhfzi@gmail.com?subject=Quote%20request">
                <Mail className="mr-2 h-5 w-5" />
                Get a quote
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://profile.luqhfzi.com/" target="_blank" rel="noopener noreferrer">
                Full CV at profile.luqhfzi.com
                <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
