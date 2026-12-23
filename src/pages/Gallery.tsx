import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import netdash from "@/assets/gallery/netdash-console.svg";
import h3c from "@/assets/gallery/cisco-to-h3c-switch-replacement.svg";
import zabbix from "@/assets/gallery/zabbix-campus-monitoring.svg";
import platform from "@/assets/gallery/self-hosted-platform-backups.svg";
import lab from "@/assets/gallery/proxmox-local-ai-lab.svg";
import ansible from "@/assets/gallery/ansible-laravel-deployment.svg";
import kad from "@/assets/gallery/kad-kahwin-digital.svg";
import robotics from "@/assets/gallery/robotics-coding-teaching.svg";

interface Project {
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  ai?: boolean;
}

// Illustrations are original drawings, one per project, in src/assets/gallery/.
const projects: Project[] = [
  {
    title: "NetDash: network operations console",
    description:
      "One audited web console that replaced Telnet sessions, text backups and spreadsheets. It covers about 150 Cisco switches, with 128 routes and 1,040 automated tests.",
    image: netdash,
    category: "Networking",
    tags: ["Python", "Flask", "SQLite", "D3.js", "SNMP", "CDP", "Nginx"],
    ai: true,
  },
  {
    title: "Cisco to H3C switch replacement",
    description:
      "Cisco configurations converted to H3C Comware 7 and corrected on the installed switch. Old and new configurations are compared before cutover, which has caught missing VLAN and uplink settings.",
    image: h3c,
    category: "Networking",
    tags: ["Cisco IOS", "H3C Comware 7", "VLANs", "Trunks"],
  },
  {
    title: "Zabbix campus monitoring",
    description:
      "Availability checks, host groups and email notification for about 300 devices. Scripts create switch and UPS hosts in bulk.",
    image: zabbix,
    category: "Monitoring",
    tags: ["Zabbix", "ICMP", "Python", "JSON-RPC API", "SMTP"],
  },
  {
    title: "Self-hosted platform and backups",
    description:
      "Several web applications published through Cloudflare Tunnel, with daily, weekly and monthly backup sets. Storage was expanded to about 939 GB.",
    image: platform,
    category: "Infrastructure",
    tags: ["Dell OptiPlex", "Ubuntu", "LVM", "Nginx", "Cloudflare Tunnel", "rsync"],
  },
  {
    title: "Proxmox and local AI lab",
    description:
      "Private language models for coding support. An AI virtual machine with 16 vCPU and 64 GB memory is reached through Open WebUI and an API.",
    image: lab,
    category: "Infrastructure",
    tags: ["PowerEdge R630", "Proxmox VE", "Ollama", "Open WebUI", "Qwen2.5-Coder"],
  },
  {
    title: "Ansible Laravel deployment",
    description:
      "Repeatable server builds for single-server and split application and database deployments. Setup time was reduced by 80%.",
    image: ansible,
    category: "Automation",
    tags: ["Ansible", "Ubuntu", "PHP-FPM", "Nginx", "MySQL", "Redis"],
  },
  {
    title: "Kad Kahwin Digital",
    description:
      "A live wedding e-card platform where couples design a card, collect RSVPs and receive guest photographs. Moved from Node.js to Laravel in November 2026.",
    image: kad,
    category: "Web",
    tags: ["Laravel 12", "Alpine.js", "MySQL"],
    ai: true,
  },
  {
    title: "Robotics and coding teaching",
    description:
      "Teaching robotics and coding to children and teenagers, and correcting sketches, wiring, board settings and communication faults.",
    image: robotics,
    category: "Teaching",
    tags: ["Arduino", "C and C++", "Wiring", "Sketches"],
  },
];

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

const Gallery = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState("All");

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Project Gallery</h1>
            <p className="text-xl text-muted-foreground">
              Illustrations of the networking, server and web projects I have worked on.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <Button
                key={c}
                size="sm"
                variant={filter === c ? "default" : "outline"}
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
              >
                {c}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((project) => (
              <Card
                key={project.title}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSelected(project)}
                className="overflow-hidden cursor-pointer group hover:border-primary/50 transition-colors"
                onClick={() => setSelected(project)}
              >
                <div className="aspect-video overflow-hidden bg-secondary">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="text-xs text-primary font-medium mb-1">{project.category}</div>
                  <h3 className="font-bold mb-1">{project.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              {selected && (
                <div>
                  <img src={selected.image} alt={selected.title} className="w-full rounded-lg mb-4" />
                  <div className="text-xs text-primary font-medium mb-1">{selected.category}</div>
                  <DialogTitle className="text-2xl font-bold mb-2">{selected.title}</DialogTitle>
                  <DialogDescription className="text-muted-foreground mb-4">
                    {selected.description}
                  </DialogDescription>
                  <div className="flex flex-wrap gap-2">
                    {selected.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {selected.ai && (
                    <p className="text-sm text-muted-foreground mt-4">Developed with AI assistance</p>
                  )}
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
