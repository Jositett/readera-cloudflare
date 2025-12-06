/**
 * PDF Viewer Component
 * Displays PDF content with navigation and reading controls
 */

import { useState, useCallback, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

interface PdfViewerProps {
  fileUrl: string;
  onProgressUpdate?: (progress: number, position: string) => void;
  initialProgress?: number;
  onHighlight?: (text: string, position: string) => void;
  onBookmark?: (position: string) => void;
}

export default function PdfViewer({
  fileUrl,
  onProgressUpdate,
  initialProgress = 0,
  onHighlight,
  onBookmark,
}: PdfViewerProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [rotation, setRotation] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize page from progress
  useEffect(() => {
    if (numPages && initialProgress > 0) {
      const initialPage = Math.round((initialProgress / 100) * numPages);
      setPageNumber(Math.max(1, Math.min(initialPage, numPages)));
    }
  }, [numPages, initialProgress]);

  // Update progress when page changes
  useEffect(() => {
    if (numPages && onProgressUpdate) {
      const progress = (pageNumber / numPages) * 100;
      onProgressUpdate(progress, `page-${pageNumber}`);
    }
  }, [pageNumber, numPages, onProgressUpdate]);

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
    setError(null);
  }, []);

  const onDocumentLoadError = useCallback((error: Error) => {
    setError('Failed to load PDF document');
    setLoading(false);
    console.error('PDF load error:', error);
  }, []);

  const goToPrevPage = () => {
    setPageNumber(prev => Math.max(1, prev - 1));
  };

  const goToNextPage = () => {
    setPageNumber(prev => Math.min(numPages || 1, prev + 1));
  };

  const zoomIn = () => {
    setScale(prev => Math.min(3.0, prev + 0.25));
  };

  const zoomOut = () => {
    setScale(prev => Math.max(0.5, prev - 0.25));
  };

  const rotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim() && onHighlight) {
      onHighlight(selection.toString(), `page-${pageNumber}`);
    }
  };

  const handleBookmark = () => {
    if (onBookmark) {
      onBookmark(`page-${pageNumber}`);
    }
  };

  if (error) {
    return (
      <Alert className="m-4">
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Controls */}
      <div className="flex items-center justify-between p-4 border-b bg-background">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={goToPrevPage}
            disabled={pageNumber <= 1 || loading}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <span className="text-sm min-w-[80px] text-center">
            {loading ? '...' : `${pageNumber} / ${numPages || 0}`}
          </span>

          <Button
            variant="outline"
            size="sm"
            onClick={goToNextPage}
            disabled={pageNumber >= (numPages || 1) || loading}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={zoomOut}>
            <ZoomOut className="w-4 h-4" />
          </Button>

          <span className="text-sm min-w-[60px] text-center">
            {Math.round(scale * 100)}%
          </span>

          <Button variant="outline" size="sm" onClick={zoomIn}>
            <ZoomIn className="w-4 h-4" />
          </Button>

          <Button variant="outline" size="sm" onClick={rotate}>
            <RotateCw className="w-4 h-4" />
          </Button>

          <Button variant="outline" size="sm" onClick={handleBookmark}>
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      {numPages && (
        <div className="px-4 py-2">
          <Progress value={(pageNumber / numPages) * 100} className="h-2" />
        </div>
      )}

      {/* PDF Viewer */}
      <div className="flex-1 overflow-auto p-4">
        <div className="flex justify-center">
          <Document
            file={fileUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div className="flex items-center justify-center h-64">
                <div className="text-muted-foreground">Loading PDF...</div>
              </div>
            }
            error={
              <div className="flex items-center justify-center h-64">
                <div className="text-destructive">Failed to load PDF</div>
              </div>
            }
          >
            <Page
              pageNumber={pageNumber}
              scale={scale}
              rotate={rotation}
              onMouseUp={handleTextSelection}
              renderTextLayer={true}
              renderAnnotationLayer={true}
              className="shadow-lg"
            />
          </Document>
        </div>
      </div>

      {/* Zoom Slider */}
      <div className="p-4 border-t bg-background">
        <div className="flex items-center gap-4">
          <span className="text-sm">Zoom:</span>
          <Slider
            value={[scale]}
            onValueChange={([value]) => setScale(value)}
            min={0.5}
            max={3.0}
            step={0.25}
            className="flex-1"
          />
          <span className="text-sm min-w-[40px]">{Math.round(scale * 100)}%</span>
        </div>
      </div>
    </div>
  );
}