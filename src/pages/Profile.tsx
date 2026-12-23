import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, BookOpen, ExternalLink, GraduationCap } from "lucide-react";

const Profile = () => {
  return (
    <div className="min-h-screen py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 motion-safe:animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Professional Profile</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Network Support Engineer
            </p>
            <Button size="lg" asChild>
              <a
                href="https://profile.luqhfzi.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Full CV
                <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>

          <Card className="bg-gradient-card border-card-border shadow-sm mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">About Me</h2>
              <div className="space-y-4 text-foreground/90 leading-relaxed">
                <p>
                  I work for CET Development at Hospital Sungai Buloh, where I support about 222
                  network devices. My work covers Cisco and H3C switching, wireless access,
                  troubleshooting, and monitoring.
                </p>
                <p>
                  I built NetDash with AI assistance to back up configurations, track changes,
                  and monitor about 150 Cisco switches. I’m responsible for its deployment and
                  operation.
                </p>
                <p>
                  At Nazsoft Tech, I used Ansible to cut Laravel server setup time by 80%.
                  I run a self-hosted Linux platform and teach robotics and coding.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-card">
              <CardContent className="p-6 text-center">
                <Award className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">Certification</h3>
                <p className="text-sm text-muted-foreground">
                  Certified Information Security Awareness Manager (CISAM)
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-6 text-center">
                <BookOpen className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">Cisco Networking Academy Courses</h3>
                <p className="text-sm text-muted-foreground">
                  CCNAv7 and CCNP ENCOR
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-6 text-center">
                <GraduationCap className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">Education</h3>
                <p className="text-sm text-muted-foreground">
                  Bachelor of Computer Science (Hons.) in Computer Networking, UiTM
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
