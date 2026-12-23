import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const servicesLinks = [
    { name: "All Services", path: "/services" },
    { name: "VPN", path: "/vpn" },
    { name: "Website", path: "/website" },
    { name: "Computer Services", path: "/computer-services" },
    { name: "Automation", path: "/automation" },
    { name: "Business Email Setup", path: "/email-service" },
    { name: "IoT Project", path: "/iot-project" },
    { name: "Digital Products (Etsy)", path: "/etsy" },
  ];

  const mainLinks = [
    { name: "Home", path: "/" },
      ];

  const trailingLinks = [
    { name: "Work", path: "/gallery" },
    { name: "About", path: "/profile" },
  ];

  const quoteHref = "mailto:lukhfzi@gmail.com?subject=Quote%20request";

  const isActive = (path: string) => location.pathname === path;
  const isServicesActive = servicesLinks.some((l) => isActive(l.path));

  const linkClass = (active: boolean) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      active
        ? "text-primary bg-secondary"
        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
    }`;

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" aria-label="Lukman Hafizi, home" className="font-bold text-xl text-primary rounded-md">
            LH
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {mainLinks.map((link) => (
              <Link key={link.path} to={link.path} className={linkClass(isActive(link.path))}>
                {link.name}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger className={`${linkClass(isServicesActive)} inline-flex items-center gap-1 outline-none`}>
                Services
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="bg-background border border-border">
                {servicesLinks.map((link) => (
                  <DropdownMenuItem key={link.path} asChild>
                    <Link
                      to={link.path}
                      className={`w-full cursor-pointer ${isActive(link.path) ? "bg-secondary font-medium" : ""}`}
                    >
                      {link.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {trailingLinks.map((link) => (
              <Link key={link.path} to={link.path} className={linkClass(isActive(link.path))}>
                {link.name}
              </Link>
            ))}
            <Button size="sm" className="ml-2" asChild>
              <a href={quoteHref}>Get a quote</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-1">
            {mainLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block ${linkClass(isActive(link.path))}`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-2 pb-1 px-4 text-xs uppercase tracking-wider text-muted-foreground">
              Services
            </div>
            {servicesLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block ml-2 ${linkClass(isActive(link.path))}`}
              >
                {link.name}
              </Link>
            ))}

            {trailingLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block ${linkClass(isActive(link.path))}`}
              >
                {link.name}
              </Link>
            ))}
            <Button className="w-full mt-2" asChild>
              <a href={quoteHref}>Get a quote</a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
