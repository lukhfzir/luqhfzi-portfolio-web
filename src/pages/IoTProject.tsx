import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Wifi, Cpu, Server, Cog } from "lucide-react";

const IoTProject = () => {
  const features = [
    {
      icon: Cpu,
      title: "Device Integration",
      points: [
        "Connect sensors, microcontrollers, and smart devices",
        "Support for Arduino, ESP32, Raspberry Pi, and more",
        "Wired and wireless communication setup",
      ],
    },
    {
      icon: Wifi,
      title: "Connectivity & Networking",
      points: [
        "Wi-Fi, Bluetooth, LoRa, and MQTT configurations",
        "Local network and cloud bridge setup",
        "Secure device-to-device communication",
      ],
    },
    {
      icon: Server,
      title: "Data Collection & Dashboard",
      points: [
        "Centralized sensor data collection",
        "Real-time monitoring dashboards",
        "Data logging and visualization",
      ],
    },
    {
      icon: Cog,
      title: "Automation & Control",
      points: [
        "Rule-based triggers and notifications",
        "Remote control interfaces",
        "Integration with existing systems",
      ],
    },
  ];

  const deliverables = [
    "Hardware recommendation and sourcing guidance",
    "Firmware configuration and flashing",
    "Backend data collection service",
    "Web dashboard for monitoring and control",
    "Documentation and handover",
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm text-muted-foreground mb-6">
            <Cpu className="h-4 w-4" />
            Smart Devices & Connected Systems
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            IoT Project Development
          </h1>
          <p className="text-xl text-muted-foreground">
            End-to-end IoT solutions — from sensors and connectivity to a live dashboard you can monitor anywhere.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <a href="#contact">Start Your IoT Project</a>
            </Button>
          </div>
        </div>

        {/* What we offer */}
        <div className="max-w-6xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-center mb-10">What You Get</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <Card key={i} className="bg-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <f.icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-xl">{f.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {f.points.map((p, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{p}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Deliverables */}
        <div className="max-w-3xl mx-auto">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Project Deliverables</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {deliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
              <div className="pt-6 text-center">
                <p className="text-muted-foreground mb-4">
                  Pricing depends on device count, complexity, and dashboard requirements. Contact me for a custom quote.
                </p>
                <Button size="lg" asChild>
                  <a href="#contact">Request a Quote</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default IoTProject;
