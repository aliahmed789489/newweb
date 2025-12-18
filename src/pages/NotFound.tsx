import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-[60vh] flex items-center justify-center py-20">
      <div className="container">
        <div className="max-w-lg mx-auto text-center">
          <h1 className="font-heading font-bold text-6xl md:text-8xl text-gold mb-4">
            404
          </h1>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-4">
            Page Not Found
          </h2>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Button variant="gold" size="lg" asChild>
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
