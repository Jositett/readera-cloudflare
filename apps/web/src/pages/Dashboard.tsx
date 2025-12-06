/**
 * Dashboard Page
 * Main dashboard with reading stats and recent activity
 */

import { Link } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  Target,
  TrendingUp,
  Upload,
  ArrowRight,
  Library,
  Sparkles,
  Calendar,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuthStore } from '@/stores/auth-store';
import { useContent } from '@/hooks/useContent';
import { useReadingHistory } from '@/hooks/useReading';
import { useHighlights } from '@/hooks/useReading';
import { formatDistanceToNow } from 'date-fns';
import type { Content, ReadingProgress, Highlight } from '@/types';

export default function Dashboard() {
  const { user } = useAuthStore();
  const firstName = user?.username?.split(' ')[0] || 'Reader';

  // Fetch user's content
  const { data: contentData, isLoading: contentLoading, error: contentError } = useContent({
    limit: 10,
    sort: 'updatedAt',
    order: 'desc'
  });

  // Fetch reading progress for all user's content
  const { data: highlightsData, isLoading: highlightsLoading } = useHighlights();
  const { data: readingHistory, isLoading: historyLoading } = useReadingHistory();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  // Calculate real stats
  const calculateStats = () => {
    const contents = contentData?.contents || [];
    const highlights = highlightsData || [];
    const history = readingHistory || [];

    // Books read (completed content)
    const booksRead = contents.filter((content: Content) => content.category === 'book').length;

    // Total reading time from history (convert seconds to hours)
    const totalReadingTime = history.reduce((total: number, item: ReadingProgress) => total + (item.totalReadTime || 0), 0);
    const readingTimeHours = Math.round(totalReadingTime / 3600);

    // Current streak (simplified - days with reading activity in last 7 days)
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toDateString();
    });

    const readingDays = new Set(
      history
        .filter((item: ReadingProgress) => {
          const itemDate = new Date(item.lastReadAt).toDateString();
          return last7Days.includes(itemDate);
        })
        .map((item: ReadingProgress) => new Date(item.lastReadAt).toDateString())
    ).size;

    // Highlights count
    const highlightsCount = highlights.length;

    return [
      {
        label: 'Books Read',
        value: booksRead.toString(),
        change: contents.length > 0 ? `of ${contents.length} total` : 'Start reading!',
        icon: BookOpen,
        color: 'text-primary',
        bg: 'bg-primary/10',
      },
      {
        label: 'Reading Time',
        value: `${readingTimeHours}h`,
        change: readingTimeHours > 0 ? 'Total time spent reading' : 'No reading time yet',
        icon: Clock,
        color: 'text-accent',
        bg: 'bg-accent/10',
      },
      {
        label: 'Current Streak',
        value: `${readingDays} days`,
        change: readingDays > 0 ? 'This week' : 'Start your streak!',
        icon: Target,
        color: 'text-green-600 dark:text-green-500',
        bg: 'bg-green-500/10',
      },
      {
        label: 'Highlights',
        value: highlightsCount.toString(),
        change: highlightsCount > 0 ? 'Total highlights created' : 'Create your first highlight',
        icon: Sparkles,
        color: 'text-purple-600 dark:text-purple-500',
        bg: 'bg-purple-500/10',
      },
    ];
  };

  // Get continue reading items (content with progress)
  const getContinueReading = () => {
    if (!contentData?.contents) return [];

    return contentData.contents
      .filter((content: Content) => content.category === 'book')
      .slice(0, 3)
      .map((content: Content) => ({
        id: content.id,
        title: content.title,
        author: content.author?.username || content.metadata?.author || 'Unknown Author',
        progress: 0, // TODO: Get actual progress from reading progress API
        lastRead: content.updatedAt ? formatDistanceToNow(new Date(content.updatedAt), { addSuffix: true }) : 'Never',
        cover: content.coverUrl,
      }));
  };

  // Get recent activity
  const getRecentActivity = () => {
    const activities: Array<{
      type: 'highlight' | 'progress' | 'upload';
      book: string;
      text: string;
      time: string;
    }> = [];

    // Add recent highlights
    if (highlightsData) {
      highlightsData.slice(0, 2).forEach((highlight: Highlight) => {
        activities.push({
          type: 'highlight',
          book: highlight.contentId, // TODO: Get content title
          text: highlight.text.length > 50 ? `${highlight.text.substring(0, 50)}...` : highlight.text,
          time: formatDistanceToNow(new Date(highlight.createdAt), { addSuffix: true }),
        });
      });
    }

    // Add recent content updates
    if (contentData?.contents) {
      contentData.contents.slice(0, 1).forEach((content: Content) => {
        activities.push({
          type: 'upload',
          book: content.title,
          text: 'Added to library',
          time: formatDistanceToNow(new Date(content.createdAt), { addSuffix: true }),
        });
      });
    }

    return activities.slice(0, 3);
  };

  const stats = calculateStats();
  const continueReading = getContinueReading();
  const recentActivity = getRecentActivity();
  const isLoading = contentLoading || highlightsLoading || historyLoading;

  // Handle loading state
  if (isLoading) {
    return (
      <div className="container py-8 space-y-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  // Handle error state
  if (contentError) {
    return (
      <div className="container py-8 space-y-8">
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <div className="text-red-500 mb-4">
            <Sparkles className="h-12 w-12 mx-auto" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Unable to load dashboard</h2>
          <p className="text-muted-foreground mb-4">
            {contentError.message || 'Something went wrong while loading your data.'}
          </p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-medium tracking-tight">
            {getGreeting()}, {firstName}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your reading journey
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/library">
            <Button variant="outline" className="gap-2">
              <Library className="h-4 w-4" />
              Library
            </Button>
          </Link>
          <Link to="/upload">
            <Button className="gap-2 btn-glow">
              <Upload className="h-4 w-4" />
              Upload
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="glass-card p-5 hover-lift animate-fade-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-display font-medium mt-1">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Continue Reading */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-medium">Continue Reading</h2>
            <Link to="/library" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="space-y-3">
            {continueReading.map((book: { id: string; title: string; author: string; progress: number; lastRead: string; cover: string }, i: number) => (
              <Link
                key={book.id}
                to={`/reader/${book.id}`}
                className="glass-card p-4 flex gap-4 hover-lift group animate-fade-in"
                style={{ animationDelay: `${(i + 4) * 100}ms` } as React.CSSProperties}
              >
                {/* Cover placeholder */}
                <div className="w-16 h-24 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0 border border-border/50">
                  <BookOpen className="h-6 w-6 text-primary/60" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium truncate group-hover:text-primary transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{book.author}</p>
                  
                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{book.progress}% complete</span>
                      <span className="text-xs text-muted-foreground">{book.lastRead}</span>
                    </div>
                    <Progress value={book.progress} className="h-1.5" />
                  </div>
                </div>

                <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="h-5 w-5 text-primary" />
                </div>
              </Link>
            ))}
          </div>

          {continueReading.length === 0 && (
            <div className="glass-card p-12 text-center">
              <BookOpen className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="font-medium mb-2">No books in progress</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Upload your first book to start reading
              </p>
              <Link to="/upload">
                <Button>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Book
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Reading Goal */}
          <div className="glass-card p-5 animate-fade-in delay-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Weekly Goal</h3>
                <p className="text-sm text-muted-foreground">5 of 7 days</p>
              </div>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                <div
                  key={day}
                  className={`flex-1 h-8 rounded ${
                    day <= 5 ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              2 more days to reach your goal!
            </p>
          </div>

          {/* Recent Activity */}
          <div className="glass-card p-5 animate-fade-in delay-400">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium">Recent Activity</h3>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'highlight' ? 'bg-yellow-500' :
                    activity.type === 'progress' ? 'bg-primary' : 'bg-green-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.book} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="glass-card p-5 animate-fade-in delay-500">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h3 className="font-medium">This Week</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-display font-medium">2.5h</p>
                <p className="text-xs text-muted-foreground">Avg. daily</p>
              </div>
              <div>
                <p className="text-2xl font-display font-medium">142</p>
                <p className="text-xs text-muted-foreground">Pages read</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
