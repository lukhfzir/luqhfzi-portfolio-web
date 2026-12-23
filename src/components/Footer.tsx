import { Github, Linkedin, Mail, User } from "lucide-react";

const contactLinks = [
  { href: "https://profile.luqhfzi.com", label: "Full CV", icon: User },
  { href: "https://github.com/lukhfzir", label: "GitHub", icon: Github },
  { href: "https://linkedin.com/in/lukhfzi", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:lukhfzi@gmail.com", label: "lukhfzi@gmail.com", icon: Mail },
];

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-border bg-background-secondary">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-2">Get a quote</h3>
          <p className="text-muted-foreground mb-6">Email me what you need and I will reply with a scope and price.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {contactLinks.map(({ href, label, icon: Icon }) => (
              <a key={href} href={href} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Luqhfzi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
