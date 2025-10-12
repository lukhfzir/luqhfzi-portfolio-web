import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Package } from "lucide-react";

const Etsy = () => {
  const products = [
    {
      title: "Custom Server Scripts",
      description: "Pre-configured automation scripts for common server tasks",
      price: "$15",
    },
    {
      title: "Network Configuration Templates",
      description: "Ready-to-use templates for network device setup",
      price: "$20",
    },
    {
      title: "Monitoring Dashboard Themes",
      description: "Beautiful Grafana and Kibana dashboard templates",
      price: "$25",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <Package className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Etsy Shop
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Digital products and templates to streamline your IT operations
            </p>
            <Button size="lg" asChild>
              <a
                href="https://www.etsy.com/shop/cuttestbyluqhfzi"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Etsy Shop
                <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Shop Description */}
          <Card className="bg-card mb-12">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">About the Shop</h2>
              <p className="text-foreground/90 leading-relaxed mb-4">
                Discover a curated collection of digital products designed to help IT professionals 
                and businesses streamline their operations. From automation scripts to configuration 
                templates, each product is crafted with attention to detail and tested in real-world scenarios.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                All products come with documentation and support to ensure you can implement them 
                quickly and effectively in your environment.
              </p>
            </CardContent>
          </Card>

          {/* Featured Products */}
          <div>
            <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {products.map((product, index) => (
                <Card key={index} className="bg-card hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="aspect-square bg-secondary/50 rounded-lg mb-4 flex items-center justify-center">
                      <Package className="h-16 w-16 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{product.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">
                        {product.price}
                      </span>
                      <Button size="sm" variant="outline" asChild>
                        <a
                          href="https://www.etsy.com/shop/cuttestbyluqhfzi"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <Card className="bg-secondary/30 border-primary/50">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">
                Why Choose These Products?
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-2 text-primary">Time-Saving</h4>
                  <p className="text-muted-foreground text-sm">
                    Pre-built solutions that you can implement immediately, saving hours of development time
                  </p>
                </div>
                <div>
                  <h4 className="font-bold mb-2 text-primary">Battle-Tested</h4>
                  <p className="text-muted-foreground text-sm">
                    All products are tested in production environments to ensure reliability
                  </p>
                </div>
                <div>
                  <h4 className="font-bold mb-2 text-primary">Documentation Included</h4>
                  <p className="text-muted-foreground text-sm">
                    Comprehensive guides and examples to help you get started quickly
                  </p>
                </div>
                <div>
                  <h4 className="font-bold mb-2 text-primary">Support Available</h4>
                  <p className="text-muted-foreground text-sm">
                    Get help with implementation and customization when you need it
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Etsy;
