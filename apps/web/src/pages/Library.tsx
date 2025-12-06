/**
 * Library Page - Browse and manage content
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Grid3X3,
  List,
  BookOpen,
  FileText,
  Mail,
  Plus,
  Clock,
  Eye,
  Heart,
  Trash2,
  Play,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ROUTES, CONTENT_CATEGORY_LABELS, PAGINATION } from '@/lib/constants';
import { useDebounce } from '@/hooks/useDebounce';
import {
  useContent,
  useBooks,
  useBlogs,
  useNewsletters,
  useSearchContent,
  useDeleteContent
} from '@/hooks/useContent';
import { useToast } from '@/hooks/use-toast';
import type { Content, ContentCategory, PaginationParams } from '@/types';


const categoryIcons: Record<ContentCategory, typeof BookOpen> = {
  book: BookOpen,
  blog: FileText,
  newsletter: Mail,
};

function ContentCard({
  content,
  viewMode,
  onDelete
}: {
  content: Content;
  viewMode: 'grid' | 'list';
  onDelete: (id: string) => void;
}) {
  const CategoryIcon = categoryIcons[content.category];

  if (viewMode === 'list') {
    return (
      <div className="group flex gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
        <Link
          to={`${ROUTES.READER}/${content.id}`}
          className="flex gap-4 flex-1 min-w-0"
        >
          <div className="relative w-20 h-28 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
            {content.coverUrl ? (
              <img
                src={content.coverUrl}
                alt={content.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <CategoryIcon className="w-8 h-8 text-muted-foreground" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <Badge variant="secondary" className="mb-2 text-xs">
                  {CONTENT_CATEGORY_LABELS[content.category as keyof typeof CONTENT_CATEGORY_LABELS]}
                </Badge>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {content.title}
                </h3>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-primary"
                  asChild
                >
                  <Link to={`${ROUTES.READER}/${content.id}`}>
                    <Play className="w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={(e) => {
                    e.preventDefault();
                    onDelete(content.id);
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
              {content.description}
            </p>

            <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {content.readingTime} min
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {content.viewCount.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                {content.likeCount.toLocaleString()}
              </span>
            </div>
          </div>
        </Link>
      </div>
    );
  }
  
  return (
    <div className="group relative flex flex-col rounded-xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
      <Link to={`${ROUTES.READER}/${content.id}`} className="flex flex-col flex-1">
        <div className="relative aspect-[3/4] bg-muted overflow-hidden">
          {content.coverUrl ? (
            <img
              src={content.coverUrl}
              alt={content.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <CategoryIcon className="w-16 h-16 text-muted-foreground" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <Badge className="absolute top-3 left-3 bg-background/90 text-foreground text-xs">
            {CONTENT_CATEGORY_LABELS[content.category as keyof typeof CONTENT_CATEGORY_LABELS]}
          </Badge>

          {/* Quick Actions Overlay */}
          <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 bg-background/90 hover:bg-background"
              asChild
            >
              <Link to={`${ROUTES.READER}/${content.id}`}>
                <Play className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 bg-background/90 hover:bg-destructive hover:text-destructive-foreground"
              onClick={(e) => {
                e.preventDefault();
                onDelete(content.id);
              }}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
            {content.title}
          </h3>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-3 flex-1">
            {content.description}
          </p>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {content.readingTime} min
            </span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {content.viewCount.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                {content.likeCount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function Library() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [activeTab, setActiveTab] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(searchQuery, 300);
  const { toast } = useToast();

  // Build pagination params
  const paginationParams: PaginationParams = {
    page: currentPage,
    limit: PAGINATION.DEFAULT_PAGE_SIZE,
    sort: sortBy === 'newest' ? 'createdAt' : sortBy === 'oldest' ? 'createdAt' : sortBy === 'popular' ? 'viewCount' : 'title',
    order: sortBy === 'oldest' ? 'asc' : 'desc',
  };

  // Use appropriate hooks based on active tab and search
  const isSearching = debouncedSearch.length > 2;

  const allContentQuery = useContent(paginationParams);
  const booksQuery = useBooks(paginationParams);
  const blogsQuery = useBlogs(paginationParams);
  const newslettersQuery = useNewsletters(paginationParams);
  const searchQueryHook = useSearchContent(debouncedSearch, paginationParams);
  const deleteMutation = useDeleteContent();

  // Determine which query to use
  let currentQuery;
  if (isSearching) {
    currentQuery = searchQueryHook;
  } else {
    switch (activeTab) {
      case 'book':
        currentQuery = booksQuery;
        break;
      case 'blog':
        currentQuery = blogsQuery;
        break;
      case 'newsletter':
        currentQuery = newslettersQuery;
        break;
      default:
        currentQuery = allContentQuery;
    }
  }

  const { data, isLoading, error } = currentQuery;
  const content = data?.contents || [];
  const total = data?.total || 0;
  const hasMore = data?.hasMore || false;

  // Handle delete
  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this content?')) {
      try {
        await deleteMutation.mutateAsync(id);
        toast({
          title: 'Success',
          description: 'Content deleted successfully',
        });
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to delete content',
          variant: 'destructive',
        });
      }
    }
  };

  // Reset page when filters change
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };
  
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Library</h1>
            <p className="text-muted-foreground mt-1">
              Discover books, articles, and newsletters
            </p>
          </div>
          
          <Link to={ROUTES.CREATE}>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create Content
            </Button>
          </Link>
        </div>
        
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search content..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={handleSortChange}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="title">Title A-Z</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex rounded-lg border border-border overflow-hidden">
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setViewMode('grid')}
                className="rounded-none"
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setViewMode('list')}
                className="rounded-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
        
        {/* Category Tabs */}
        <Tabs value={activeTab} onValueChange={handleTabChange} className="mb-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="all" className="gap-2">
              All
              <Badge variant="secondary" className="ml-1 text-xs">
                {total}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="book" className="gap-2">
              <BookOpen className="w-4 h-4" />
              Books
            </TabsTrigger>
            <TabsTrigger value="blog" className="gap-2">
              <FileText className="w-4 h-4" />
              Blogs
            </TabsTrigger>
            <TabsTrigger value="newsletter" className="gap-2">
              <Mail className="w-4 h-4" />
              Newsletters
            </TabsTrigger>
          </TabsList>
        </Tabs>
        
        {/* Content Grid/List */}
        {isLoading ? (
          <div className="flex justify-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center">
              <Search className="w-8 h-8 text-destructive" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Error loading content</h3>
            <p className="text-muted-foreground mb-4">
              {error.message || 'Something went wrong. Please try again.'}
            </p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        ) : content.length > 0 ? (
          <>
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'flex flex-col gap-4'
              }
            >
              {content.map((item: Content) => (
                <ContentCard key={item.id} content={item} viewMode={viewMode} onDelete={handleDelete} />
              ))}
            </div>

            {/* Pagination */}
            {total > PAGINATION.DEFAULT_PAGE_SIZE && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                <span className="text-sm text-muted-foreground px-4">
                  Page {currentPage} of {Math.ceil(total / PAGINATION.DEFAULT_PAGE_SIZE)}
                </span>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={!hasMore}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {isSearching ? 'No search results' : 'No content found'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {isSearching
                ? 'Try different keywords or check your spelling'
                : 'Start by creating your first piece of content'
              }
            </p>
            <div className="flex gap-2 justify-center">
              {isSearching && (
                <Button variant="outline" onClick={() => handleSearchChange('')}>
                  Clear Search
                </Button>
              )}
              <Link to={ROUTES.CREATE}>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Content
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
