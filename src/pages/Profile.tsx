import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Award, Briefcase, Code } from "lucide-react";

const Profile = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Professional Profile</h1>
            <p className="text-xl text-muted-foreground mb-8">
              DevOps Engineer & Network Specialist
            </p>
            <Button size="lg" asChild>
              <a
                href="https://profile.luqhfzi.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Full Profile
                <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>

          <Card className="bg-card mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">About Me</h2>
              <div className="space-y-4 text-foreground/90 leading-relaxed">
                <p>
                  I'm a passionate DevOps and network engineer with extensive experience in 
                  building secure, scalable infrastructure solutions. My expertise spans from 
                  network design and implementation to server administration and monitoring.
                </p>
                <p>
                  With CCNP and CCNA certifications, I bring industry-standard knowledge to 
                  every project. I specialize in automating deployments, setting up secure 
                  VPN connections, and implementing comprehensive monitoring solutions using 
                  the ELK stack.
                </p>
                <p>
                  Currently available for freelance projects and internship opportunities. 
                  I'm particularly interested in challenging projects that involve infrastructure 
                  automation, security implementations, and modern DevOps practices.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-card">
              <CardContent className="p-6 text-center">
                <Award className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">Certifications</h3>
                <p className="text-sm text-muted-foreground">
                  CCNP, CCNA, and more
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-6 text-center">
                <Briefcase className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">Experience</h3>
                <p className="text-sm text-muted-foreground">
                  5+ years in IT infrastructure
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-6 text-center">
                <Code className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">Specialties</h3>
                <p className="text-sm text-muted-foreground">
                  DevOps, VPN, Monitoring
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
