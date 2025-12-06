import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Enhanced error logging with more context
    const errorDetails = {
      type: "404_NOT_FOUND",
      pathname: location.pathname,
      search: location.search,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      referrer: document.referrer,
    };

    console.error("404 Error:", errorDetails);
    
    // You could also send this to an analytics service
    // analytics.track('page_not_found', errorDetails);
  }, [location.pathname, location.search]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigate("/");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-2xl text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
            <span className="text-4xl">🔍</span>
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-2">
            404
          </h1>
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Page Not Found
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <form onSubmit={handleSearch} className="flex gap-2 max-w-md mx-auto">
            <Input
              type="text"
              placeholder="Search for what you're looking for..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" className="gap-2">
              <Search className="h-4 w-4" />
              Search
            </Button>
          </form>

          <p className="text-sm text-muted-foreground">
            Tried URL: <code className="bg-muted px-2 py-1 rounded text-sm">{location.pathname}</code>
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => navigate("/")}
            className="bg-primary hover:bg-primary/90 text-white"
          >
            🏠 Go Home
          </Button>
          <Button
            variant="outline"
            onClick={handleGoBack}
          >
            ↩️ Go Back
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/library")}
          >
            📚 My Library
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/help")}
          >
            ❓ Help Center
          </Button>
        </div>

        <div className="mt-8 text-sm text-muted-foreground">
          <p>Still can't find what you're looking for?</p>
          <a
            href="/help"
            className="text-primary hover:text-primary/80 underline"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
