import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import cover from "@/assets/ebook-cover.png";

const PDF_HREF = "/downloads/Lukman-Hafizi-Project-Picture-Book.pdf";
const PDF_NAME = "Lukman-Hafizi-Project-Picture-Book.pdf";

const EbookCard = ({ className = "" }: { className?: string }) => (
  <Card className={`bg-card overflow-hidden max-w-4xl mx-auto ${className}`}>
    <CardContent className="p-0 grid md:grid-cols-2 items-center">
      <img
        src={cover}
        alt="Cover of the Project Picture Book: LH, with a mosaic of project screenshots"
        width={1200}
        height={850}
        loading="lazy"
        className="w-full h-full object-cover border-b md:border-b-0 md:border-r border-border"
      />
      <div className="p-6 md:p-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Project picture book</h2>
        <p className="text-muted-foreground mb-6">
          30 live websites and systems in one 10-page PDF, laid out as picture tiles with a short description and the
          technology behind each one.
        </p>
        <Button asChild size="lg">
          <a href={PDF_HREF} download={PDF_NAME}>
            <Download className="mr-2 h-5 w-5" />
            Download PDF (3.7 MB)
          </a>
        </Button>
      </div>
    </CardContent>
  </Card>
);

export default EbookCard;
