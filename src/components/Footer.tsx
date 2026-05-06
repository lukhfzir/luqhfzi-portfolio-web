import { Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="mailto:lukhfzi@gmail.com"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="h-5 w-5" />
              <span>lukhfzi@gmail.com</span>
            </a>
            <a
              href="tel:+601117958647"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="h-5 w-5" />
              <span>+60 11-1795 8647</span>
            </a>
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
