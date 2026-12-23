import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Rocket, Network, LayoutDashboard, ShieldCheck, PlayCircle, Code2, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

const Automation = () => {
  const features = [
    {
      icon: Rocket,
      title: "Auto Deployment",
      points: [
        "Deploy your apps instantly from code",
        "Integrates with Docker and GitHub Actions",
        "Reduce manual errors and save time",
      ],
    },
    {
      icon: Network,
      title: "Network Automation",
      points: [
        "Automatically configure routers, switches, and firewalls",
        "Python scripts for switch configuration and backups",
        "Apply configs across multiple devices in seconds",
      ],
    },
    {
      icon: LayoutDashboard,
      title: "Centralized Dashboard",
      points: [
        "Monitor deployments and device status",
        "View logs and results in real time",
        "Manage everything in one place",
      ],
    },
  ];

  const audience = [
    "DevOps Engineers",
    "Network Engineers",
    "IT Teams",
    "Students & learners building automation skills",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-sm text-muted-foreground mb-6">
              <Workflow className="h-4 w-4" /> System Automation
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Automate Your Deployments & Network Configuration
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              A unified platform to deploy applications and configure network devices
              automatically — faster, safer, and with less manual work.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" asChild>
                <a href="#contact">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#demo">
                  <PlayCircle className="mr-2 h-5 w-5" /> View Demo
                </a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="#contact">Try Automation</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What it does */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What This System Does</h2>
            <p className="text-muted-foreground">
              Core features that bring deployment and network operations together.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((f, i) => (
              <Card key={i} className="hover:border-primary/50 transition-colors">
                <CardHeader>
                  <f.icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-xl">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-foreground/90">
                    {f.points.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Who It's For</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {audience.map((a, i) => (
                <Card key={i} className="text-center">
                  <CardContent className="p-6">
                    <p className="font-medium">{a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why it's valuable */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why It Matters</h2>
            <p className="text-lg text-foreground/90 leading-relaxed">
              Modern infrastructure requires speed and reliability. Manual deployment
              and network configuration are slow and error-prone. This platform
              simplifies both by bringing automation into a single, easy-to-use interface.
            </p>
          </div>
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Demo Examples</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <Network className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Network Config Push</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Click a button → System connects to a router → Applies configuration → Returns success status.
                  </p>
                  <pre className="bg-muted rounded-lg p-4 text-xs overflow-x-auto">
{`$ automate push --device router-01 --config vlan-update.yml
[OK] Connected to 10.0.0.1
[OK] Applied 12 commands
[OK] Saved running-config`}
                  </pre>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Code2 className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Auto App Deployment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Push code → System automatically builds and deploys your app.
                  </p>
                  <pre className="bg-muted rounded-lg p-4 text-xs overflow-x-auto">
{`$ git push origin main
> build: docker image ready
> deploy: rolling update complete
> status: https://app.example.com (healthy)`}
                  </pre>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardContent className="p-8 flex items-start gap-4">
                <ShieldCheck className="h-10 w-10 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Built With Security In Mind</h3>
                  <p className="text-muted-foreground">
                    Secure credential handling and controlled access ensure safe
                    automation of critical systems.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Lukman Hafizi is a Network Support Engineer who uses Python for switch automation and Ansible for server setup.
            </p>
            <Button size="lg" asChild>
              <Link to="/profile">
                See My Profile <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Automation;
