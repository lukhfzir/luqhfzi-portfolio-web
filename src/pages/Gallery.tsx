import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface Project {
  title: string;
  description: string;
  image: string;
  category: string;
}

// To add new project pictures, drop images into src/assets/gallery/
// and add a new entry below (or use any external URL).
const projects: Project[] = [
  {
    title: "Sample Project",
    description: "Replace this with a real project description.",
    image: "/placeholder.svg",
    category: "Networking",
  },
  {
    title: "VPN Deployment",
    description: "Secure VPN setup for a small business.",
    image: "/placeholder.svg",
    category: "VPN",
  },
  {
    title: "Server Rack Build",
    description: "Custom server rack and cabling project.",
    image: "/placeholder.svg",
    category: "Infrastructure",
  },
];

const Gallery = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Project Gallery</h1>
            <p className="text-xl text-muted-foreground">
              A pictorial showcase of my work — networking, servers, and deployments
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <Card
                key={i}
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
                  <div className="text-xs text-primary font-medium mb-1">
                    {project.category}
                  </div>
                  <h3 className="font-bold mb-1">{project.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
            <DialogContent className="max-w-3xl">
              {selected && (
                <div>
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="w-full rounded-lg mb-4"
                  />
                  <div className="text-xs text-primary font-medium mb-1">
                    {selected.category}
                  </div>
                  <h2 className="text-2xl font-bold mb-2">{selected.title}</h2>
                  <p className="text-muted-foreground">{selected.description}</p>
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
