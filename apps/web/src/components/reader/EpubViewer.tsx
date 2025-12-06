/**
 * ePub Viewer Component
 * Displays ePub content with navigation and reading controls
 */

import { useState, useEffect } from 'react';
import { ReactReader } from 'react-reader';

interface Rendition {
  themes: {
    register(name: string, theme: Record<string, any>): void;
    select(name: string): void;
    fontSize(size: string): void;
  };
  prev(): void;
  next(): void;
  getSelection(): Selection | null;
}
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Bookmark, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';

interface EpubViewerProps {
  fileUrl: string;
  onProgressUpdate?: (progress: number, position: string) => void;
  initialProgress?: number;
  onHighlight?: (text: string, position: string) => void;
  onBookmark?: (position: string) => void;
}

export default function EpubViewer({
  fileUrl,
  onProgressUpdate,
  initialProgress = 0,
  onHighlight,
  onBookmark,
}: EpubViewerProps) {
  const [location, setLocation] = useState<string | number>(initialProgress > 0 ? initialProgress / 100 : 0);
  const [rendition, setRendition] = useState<Rendition | null>(null);
  const [fontSize, setFontSize] = useState(16);
  const [loading, setLoading] = useState(true);
  // const [error, setError] = useState<string | null>(null);

  // const tocRef = useRef<any[]>([]);

  useEffect(() => {
    if (rendition) {
      rendition.themes.fontSize(`${fontSize}px`);
    }
  }, [rendition, fontSize]);

  const handleLocationChanged = (epubcifi: string) => {
    setLocation(epubcifi);

    // Calculate progress (simplified - in real implementation, you'd need to calculate based on total pages/locations)
    if (onProgressUpdate) {
      // For simplicity, we'll use a basic progress calculation
      // In a real implementation, you'd track total locations and current location
      const progress = Math.min(100, Math.max(0, parseFloat(epubcifi) * 100 || 0));
      onProgressUpdate(progress, epubcifi);
    }
  };

  const handleRenditionReady = (rend: unknown) => {
    const typedRendition = rend as Rendition;
    setRendition(typedRendition);
    setLoading(false);

    // Register themes
    typedRendition.themes.register('light', {
      body: { color: '#000', background: '#fff' }
    });
    typedRendition.themes.register('dark', {
      body: { color: '#fff', background: '#000' }
    });
    typedRendition.themes.register('sepia', {
      body: { color: '#5b4636', background: '#f4ecd8' }
    });

    // Set default theme
    typedRendition.themes.select('light');
  };

  const goToPrev = () => {
    if (rendition) {
      rendition.prev();
    }
  };

  const goToNext = () => {
    if (rendition) {
      rendition.next();
    }
  };

  const increaseFontSize = () => {
    setFontSize(prev => Math.min(32, prev + 2));
  };

  const decreaseFontSize = () => {
    setFontSize(prev => Math.max(12, prev - 2));
  };

  const handleBookmark = () => {
    if (onBookmark && location) {
      onBookmark(location.toString());
    }
  };

  const handleTextSelection = () => {
    if (rendition) {
      const selection = rendition.getSelection();
      if (selection && selection.toString().trim() && onHighlight) {
        onHighlight(selection.toString(), location.toString());
      }
    }
  };


  return (
    <div className="flex flex-col h-full">
      {/* Controls */}
      <div className="flex items-center justify-between p-4 border-b bg-background">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={goToPrev}
            disabled={loading}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={goToNext}
            disabled={loading}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={decreaseFontSize}>
            <ZoomOut className="w-4 h-4" />
          </Button>

          <span className="text-sm min-w-[40px] text-center">
            {fontSize}px
          </span>

          <Button variant="outline" size="sm" onClick={increaseFontSize}>
            <ZoomIn className="w-4 h-4" />
          </Button>

          <Button variant="outline" size="sm" onClick={handleBookmark}>
            <Bookmark className="w-4 h-4" />
          </Button>

          <Button variant="outline" size="sm" onClick={handleTextSelection}>
            <Sparkles className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-4 py-2">
        <Progress value={typeof location === 'number' ? location * 100 : 0} className="h-2" />
      </div>

      {/* ePub Reader */}
      <div className="flex-1">
        <ReactReader
          url={fileUrl}
          location={location}
          locationChanged={handleLocationChanged}
          getRendition={handleRenditionReady}
          loadingView={
            <div className="flex items-center justify-center h-full">
              <div className="text-muted-foreground">Loading ePub...</div>
            </div>
          }
          epubOptions={{
            flow: 'paginated',
            manager: 'continuous',
          }}
        />
      </div>

      {/* Font Size Slider */}
      <div className="p-4 border-t bg-background">
        <div className="flex items-center gap-4">
          <span className="text-sm">Font Size:</span>
          <Slider
            value={[fontSize]}
            onValueChange={([value]) => setFontSize(value)}
            min={12}
            max={32}
            step={2}
            className="flex-1"
          />
          <span className="text-sm min-w-[40px]">{fontSize}px</span>
        </div>
      </div>
    </div>
  );
}