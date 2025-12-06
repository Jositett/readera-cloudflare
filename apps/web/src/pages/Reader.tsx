/**
 * Reader Page - Content reading interface
 */

import React, { useState, useEffect, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Settings,
  List,
  Share2,
  Heart,
  AlignLeft,
  AlignJustify,
  Minus,
  Plus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { READER_THEMES } from '@/lib/constants';
import type { ReaderTheme, Content, Chapter } from '@/types';
import { useContentById } from '@/hooks/useContent';
import { useReadingProgress, useUpdateProgress, useCreateHighlight, useCreateBookmark } from '@/hooks/useReading';

// Lazy load heavy viewer components
const PdfViewer = React.lazy(() => import('@/components/reader/PdfViewer'));
const EpubViewer = React.lazy(() => import('@/components/reader/EpubViewer'));

// Theme configurations
const themeStyles: Record<ReaderTheme, { bg: string; text: string; accent: string }> = {
  light: { bg: 'bg-white', text: 'text-gray-900', accent: 'text-primary' },
  dark: { bg: 'bg-gray-900', text: 'text-gray-100', accent: 'text-amber-400' },
  sepia: { bg: 'bg-amber-50', text: 'text-amber-900', accent: 'text-amber-700' },
  contrast: { bg: 'bg-black', text: 'text-white', accent: 'text-yellow-400' },
};

// Simple markdown renderer
function renderMarkdown(content: string): string {
  return content
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-6 mb-3">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-8 mb-4">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-10 mb-5">$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-muted/50 p-4 rounded-lg overflow-x-auto my-4 text-sm font-mono"><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="bg-muted/50 px-1.5 py-0.5 rounded text-sm font-mono">$1</code>')
    .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-primary/30 pl-4 italic my-4 text-muted-foreground">$1</blockquote>')
    .replace(/^(\d+)\. (.*$)/gim, '<li class="ml-6 list-decimal">$2</li>')
    .replace(/^- (.*$)/gim, '<li class="ml-6 list-disc">$2</li>')
    .replace(/\n\n/g, '</p><p class="my-4">')
    .replace(/\n/g, '<br />');
}

// Determine content type based on file URL or metadata
function getContentType(content: Content): 'markdown' | 'pdf' | 'epub' {
  if (content.fileUrl) {
    const extension = content.fileUrl.split('.').pop()?.toLowerCase();
    if (extension === 'pdf') return 'pdf';
    if (extension === 'epub') return 'epub';
  }
  // Default to markdown for books without file URLs
  return 'markdown';
}

export default function Reader() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Data fetching
  const { data: content, isLoading, error } = useContentById(id!);
  const { data: readingProgress } = useReadingProgress(id!);

  // Mutations
  const updateProgress = useUpdateProgress();
  const createHighlight = useCreateHighlight();
  const createBookmark = useCreateBookmark();

  // Reader state
  const [currentChapter, setCurrentChapter] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [progress, setProgress] = useState(0);

  // Reader settings
  const [fontSize, setFontSize] = useState(18);
  const [lineHeight, setLineHeight] = useState(1.8);
  const [theme, setTheme] = useState<ReaderTheme>('light');
  const [alignment, setAlignment] = useState<'left' | 'justify'>('left');

  // Determine content type
  const contentType = content ? getContentType(content) : 'markdown';

  // Initialize progress
  useEffect(() => {
    if (readingProgress) {
      setProgress(readingProgress.progress);
      if (contentType === 'markdown' && content?.chapters) {
        const chapterIndex = Math.floor((readingProgress.progress / 100) * content.chapters.length);
        setCurrentChapter(Math.max(0, Math.min(chapterIndex, content.chapters.length - 1)));
      }
    }
  }, [readingProgress, contentType, content]);

  const handleProgressUpdate = (newProgress: number, position: string) => {
    setProgress(newProgress);
    updateProgress.mutate({
      contentId: id!,
      progress: newProgress,
      position,
    });
  };

  const handleHighlight = (text: string, position: string) => {
    createHighlight.mutate({
      contentId: id!,
      text,
      position,
      color: 'yellow', // Default color
    });
  };

  const handleBookmark = (position: string) => {
    createBookmark.mutate({
      contentId: id!,
      position,
    });
  };

  const goToChapter = (index: number) => {
    if (content?.chapters && index >= 0 && index < content.chapters.length) {
      setCurrentChapter(index);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Update progress for chapter-based content
      const newProgress = ((index + 1) / content.chapters.length) * 100;
      handleProgressUpdate(newProgress, `chapter-${index + 1}`);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading content...</div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <Alert className="m-4">
        <AlertDescription>
          {error?.message || 'Content not found'}
        </AlertDescription>
      </Alert>
    );
  }

  const chapter = content.category === 'book' && content.chapters ? content.chapters[currentChapter] : null;
  const totalChapters = content.category === 'book' && content.chapters ? content.chapters.length : 0;
  const themeStyle = themeStyles[theme];
  
  // Loading fallback for viewer components
  const ViewerLoadingFallback = () => (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-3"></div>
        <p className="text-sm text-muted-foreground">Loading viewer...</p>
      </div>
    </div>
  );

  // Render different content based on type
  const renderContent = () => {
    if (contentType === 'pdf' && content.fileUrl) {
      return (
        <Suspense fallback={<ViewerLoadingFallback />}>
          <PdfViewer
            fileUrl={content.fileUrl}
            onProgressUpdate={handleProgressUpdate}
            initialProgress={readingProgress?.progress || 0}
            onHighlight={handleHighlight}
            onBookmark={handleBookmark}
          />
        </Suspense>
      );
    }

    if (contentType === 'epub' && content.fileUrl) {
      return (
        <Suspense fallback={<ViewerLoadingFallback />}>
          <EpubViewer
            fileUrl={content.fileUrl}
            onProgressUpdate={handleProgressUpdate}
            initialProgress={readingProgress?.progress || 0}
            onHighlight={handleHighlight}
            onBookmark={handleBookmark}
          />
        </Suspense>
      );
    }

    // Default markdown rendering for books
    if (content.category === 'book' && chapter) {
      return (
        <div className={`min-h-screen ${themeStyle.bg} ${themeStyle.text} transition-colors duration-300`}>
          {/* Top Bar */}
          <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between h-14">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                  <div className="hidden md:block">
                    <h1 className="font-semibold text-sm truncate max-w-[300px]">
                      {content.title}
                    </h1>
                    <p className="text-xs text-muted-foreground">
                      Chapter {currentChapter + 1} of {totalChapters}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {/* Table of Contents */}
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <List className="w-5 h-5" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                      <SheetHeader>
                        <SheetTitle>Table of Contents</SheetTitle>
                      </SheetHeader>
                      <ScrollArea className="h-[calc(100vh-100px)] mt-4">
                        <div className="space-y-1">
                          {content.chapters?.map((ch: Chapter, index: number) => (
                            <button
                              key={ch.id}
                              onClick={() => goToChapter(index)}
                              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                                currentChapter === index
                                  ? 'bg-primary/10 text-primary font-medium'
                                  : 'hover:bg-muted'
                              }`}
                              type="button"
                            >
                              <span className="text-xs text-muted-foreground mr-2">
                                {index + 1}.
                              </span>
                              {ch.title}
                            </button>
                          ))}
                        </div>
                      </ScrollArea>
                    </SheetContent>
                  </Sheet>

                  {/* Bookmark */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                  >
                    <Bookmark
                      className={`w-5 h-5 ${isBookmarked ? 'fill-primary text-primary' : ''}`}
                    />
                  </Button>

                  {/* Like */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsLiked(!isLiked)}
                  >
                    <Heart
                      className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`}
                    />
                  </Button>

                  {/* Settings */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Settings className="w-5 h-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-72 p-4">
                      <DropdownMenuLabel>Reader Settings</DropdownMenuLabel>
                      <DropdownMenuSeparator />

                      {/* Font Size */}
                      <div className="py-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">Font Size</span>
                          <span className="text-sm text-muted-foreground">{fontSize}px</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setFontSize(Math.max(12, fontSize - 2))}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <Slider
                            value={[fontSize]}
                            onValueChange={([v]) => setFontSize(v)}
                            min={12}
                            max={28}
                            step={2}
                            className="flex-1"
                          />
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setFontSize(Math.min(28, fontSize + 2))}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>

                      {/* Line Height */}
                      <div className="py-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">Line Height</span>
                          <span className="text-sm text-muted-foreground">{lineHeight}</span>
                        </div>
                        <Slider
                          value={[lineHeight * 10]}
                          onValueChange={([v]) => setLineHeight(v / 10)}
                          min={14}
                          max={24}
                          step={2}
                        />
                      </div>

                      {/* Theme */}
                      <div className="py-3">
                        <span className="text-sm block mb-2">Theme</span>
                        <div className="grid grid-cols-4 gap-2">
                          {(Object.keys(READER_THEMES) as ReaderTheme[]).map((t) => (
                            <button
                              key={t}
                              onClick={() => setTheme(t)}
                              className={`p-2 rounded-lg border text-xs capitalize ${
                                theme === t
                                  ? 'border-primary bg-primary/10'
                                  : 'border-border hover:border-primary/50'
                              } ${themeStyles[t].bg} ${themeStyles[t].text}`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Alignment */}
                      <div className="py-3">
                        <span className="text-sm block mb-2">Alignment</span>
                        <div className="flex gap-2">
                          <Button
                            variant={alignment === 'left' ? 'secondary' : 'outline'}
                            size="sm"
                            onClick={() => setAlignment('left')}
                            className="flex-1"
                          >
                            <AlignLeft className="w-4 h-4 mr-2" />
                            Left
                          </Button>
                          <Button
                            variant={alignment === 'justify' ? 'secondary' : 'outline'}
                            size="sm"
                            onClick={() => setAlignment('justify')}
                            className="flex-1"
                          >
                            <AlignJustify className="w-4 h-4 mr-2" />
                            Justify
                          </Button>
                        </div>
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {/* Share */}
                  <Button variant="ghost" size="icon">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Progress Bar */}
              <Progress value={progress} className="h-1" />
            </div>
          </header>

          {/* Main Content */}
          <main className="container mx-auto px-4 py-8">
            <article
              className="max-w-3xl mx-auto"
              style={{
                fontSize: `${fontSize}px`,
                lineHeight: lineHeight,
                textAlign: alignment,
              }}
            >
              {/* Chapter Title */}
              <header className="mb-8 pb-8 border-b border-border">
                <Badge variant="secondary" className="mb-4">
                  Chapter {currentChapter + 1}
                </Badge>
                <h1 className="text-3xl font-bold mb-2">{chapter.title}</h1>
              </header>

              {/* Chapter Content */}
              <div
                className="prose prose-lg max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(chapter.content) }}
              />
            </article>
          </main>

          {/* Bottom Navigation */}
          <footer className="sticky bottom-0 backdrop-blur-md bg-background/80 border-t border-border">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between h-16">
                <Button
                  variant="ghost"
                  onClick={() => goToChapter(currentChapter - 1)}
                  disabled={currentChapter === 0}
                  className="gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Previous</span>
                </Button>

                <div className="text-center">
                  <p className="text-sm font-medium">{chapter.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {currentChapter + 1} of {totalChapters} chapters
                  </p>
                </div>

                <Button
                  variant="ghost"
                  onClick={() => goToChapter(currentChapter + 1)}
                  disabled={currentChapter === totalChapters - 1}
                  className="gap-2"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </footer>
        </div>
      );
    }

    return (
      <Alert className="m-4">
        <AlertDescription>Unsupported content type</AlertDescription>
      </Alert>
    );
  };

  return renderContent();
}
