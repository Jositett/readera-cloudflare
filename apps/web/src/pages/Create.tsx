/**
 * Create/Upload Page - File upload and content creation
 */

import { useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Upload,
  FileText,
  BookOpen,
  Mail,
  ArrowLeft,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
  Plus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { apiClient } from '@/lib/api-client';
import { useCreateContent } from '@/hooks/useContent';
import { ROUTES, CONTENT_CATEGORY_LABELS } from '@/lib/constants';
import type { ContentCategory, ContentStatus, ContentFormData } from '@/types';

// File validation constants
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'application/epub+zip',
  'application/x-epub+zip'
];

// Form validation schema
const createContentSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  description: z.string().max(1000, 'Description must be less than 1000 characters').optional(),
  author: z.string().max(100, 'Author name must be less than 100 characters').optional(),
  tags: z.array(z.string()).max(10, 'Maximum 10 tags allowed'),
  category: z.enum(['book', 'blog', 'newsletter'] as const),
  coverUrl: z.string().url('Invalid URL format').optional().or(z.literal('')),
  isSubscriberOnly: z.boolean().optional(),
});

type CreateContentForm = z.infer<typeof createContentSchema>;

interface UploadedFile {
  file: File;
  preview?: string;
  progress: number;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  error?: string;
  fileKey?: string;
}

const categoryConfigs: Record<ContentCategory, {
  icon: typeof BookOpen;
  description: string;
  acceptedTypes: string;
}> = {
  book: {
    icon: BookOpen,
    description: 'Upload PDF or ePub books',
    acceptedTypes: '.pdf,.epub',
  },
  blog: {
    icon: FileText,
    description: 'Upload blog posts and articles',
    acceptedTypes: '.pdf,.epub',
  },
  newsletter: {
    icon: Mail,
    description: 'Upload newsletter content',
    acceptedTypes: '.pdf,.epub',
  },
};

// File upload component
function FileUploadArea({
  onFileSelect,
  acceptedTypes,
  isDisabled = false
}: {
  onFileSelect: (files: FileList) => void;
  acceptedTypes: string;
  isDisabled?: boolean;
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!isDisabled) setIsDragOver(true);
  }, [isDisabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (!isDisabled && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files);
    }
  }, [isDisabled, onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files);
    }
  }, [onFileSelect]);

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        isDragOver
          ? 'border-primary bg-primary/5'
          : 'border-border hover:border-primary/50'
      } ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !isDisabled && fileInputRef.current?.click()}
    >
      <Upload className={`w-12 h-12 mx-auto mb-4 ${isDragOver ? 'text-primary' : 'text-muted-foreground'}`} />
      <div className="space-y-2">
        <p className="text-lg font-medium">
          {isDragOver ? 'Drop files here' : 'Drag & drop files here'}
        </p>
        <p className="text-sm text-muted-foreground">
          or click to browse files ({acceptedTypes})
        </p>
        <p className="text-xs text-muted-foreground">
          Maximum file size: 50MB
        </p>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes}
        multiple
        className="hidden"
        onChange={handleFileInput}
        disabled={isDisabled}
      />
    </div>
  );
}

// File preview component
function FilePreview({ uploadedFile, onRemove }: {
  uploadedFile: UploadedFile;
  onRemove: () => void;
}) {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card className="relative">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            {uploadedFile.status === 'completed' ? (
              <CheckCircle className="w-8 h-8 text-green-500" />
            ) : uploadedFile.status === 'error' ? (
              <AlertCircle className="w-8 h-8 text-red-500" />
            ) : (
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium truncate">{uploadedFile.file.name}</p>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="w-6 h-6"
                onClick={onRemove}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              {formatFileSize(uploadedFile.file.size)}
            </p>

            {uploadedFile.status === 'uploading' && (
              <div className="mt-2">
                <Progress value={uploadedFile.progress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Uploading... {uploadedFile.progress}%
                </p>
              </div>
            )}

            {uploadedFile.status === 'processing' && (
              <div className="mt-2">
                <Progress value={100} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Processing file...
                </p>
              </div>
            )}

            {uploadedFile.status === 'error' && uploadedFile.error && (
              <Alert className="mt-2">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-xs">
                  {uploadedFile.error}
                </AlertDescription>
              </Alert>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Create() {
  const navigate = useNavigate();
  const createContentMutation = useCreateContent();

  const [category, setCategory] = useState<ContentCategory>('book');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CreateContentForm>({
    resolver: zodResolver(createContentSchema as any),
    defaultValues: {
      category: 'book',
      tags: [],
      isSubscriberOnly: false,
    }
  });

  const watchedTags = watch('tags') || [];
  const watchedCoverUrl = watch('coverUrl');

  // File validation
  const validateFile = (file: File): string | null => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return 'Only PDF and ePub files are allowed';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File size must be less than 50MB';
    }
    return null;
  };

  // Handle file selection
  const handleFileSelect = useCallback(async (files: FileList) => {
    const fileArray = Array.from(files);

    for (const file of fileArray) {
      const validationError = validateFile(file);
      if (validationError) {
        toast.error(`${file.name}: ${validationError}`);
        continue;
      }

      const uploadedFile: UploadedFile = {
        file,
        progress: 0,
        status: 'uploading'
      };

      setUploadedFiles(prev => [...prev, uploadedFile]);

      try {
        // Get presigned URL
        const { uploadUrl, fileKey } = await apiClient.get('/upload/presigned', {
          params: { filename: file.name, contentType: file.type } as any
        }).then(res => res.data);

        // Upload file with progress tracking
        await fetch(uploadUrl, {
          method: 'PUT',
          body: file,
          headers: {
            'Content-Type': file.type,
          },
        });

        // Update file status
        setUploadedFiles(prev =>
          prev.map(f =>
            f.file === file
              ? { ...f, status: 'processing' as const, fileKey }
              : f
          )
        );

        // Simulate processing delay
        setTimeout(() => {
          setUploadedFiles(prev =>
            prev.map(f =>
              f.file === file
                ? { ...f, status: 'completed' as const, progress: 100 }
                : f
            )
          );
        }, 2000);

      } catch (error) {
        setUploadedFiles(prev =>
          prev.map(f =>
            f.file === file
              ? {
                  ...f,
                  status: 'error' as const,
                  error: error instanceof Error ? error.message : 'Upload failed'
                }
              : f
          )
        );
      }
    }
  }, []);

  // Remove uploaded file
  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Add tag
  const addTag = (tag: string) => {
    if (tag.trim() && !watchedTags.includes(tag.trim()) && watchedTags.length < 10) {
      setValue('tags', [...watchedTags, tag.trim()]);
    }
  };

  // Remove tag
  const removeTag = (tag: string) => {
    setValue('tags', watchedTags.filter(t => t !== tag));
  };

  // Handle form submission
  const onSubmit = async (data: CreateContentForm) => {
    if (uploadedFiles.length === 0) {
      toast.error('Please upload at least one file');
      return;
    }

    if (uploadedFiles.some(f => f.status !== 'completed')) {
      toast.error('Please wait for all files to finish uploading');
      return;
    }

    try {
      if (!data.title) {
        toast.error('Title is required');
        return;
      }
      
      const contentData: ContentFormData = {
        title: data.title,
        description: data.description,
        category: data.category || 'book',
        tags: data.tags || [],
        coverUrl: data.coverUrl,
        status: 'draft' as ContentStatus,
        scheduledAt: undefined,
      };

      await createContentMutation.mutateAsync(contentData);

      toast.success('Content created successfully!');
      navigate(ROUTES.LIBRARY);
    } catch (error) {
      toast.error('Failed to create content. Please try again.');
    }
  };

  const config = categoryConfigs[category];
  const hasCompletedUploads = uploadedFiles.some(f => f.status === 'completed');

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Upload Content</h1>
              <p className="text-sm text-muted-foreground">
                Upload files and create new content
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Content Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Content Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(Object.keys(categoryConfigs) as ContentCategory[]).map((cat) => {
                  const Icon = categoryConfigs[cat].icon;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        category === cat
                          ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                          : 'border-border hover:border-primary/30 hover:bg-muted/50'
                      }`}
                    >
                      <Icon className={`w-6 h-6 mb-2 ${
                        category === cat ? 'text-primary' : 'text-muted-foreground'
                      }`} />
                      <div className="font-medium">{CONTENT_CATEGORY_LABELS[cat as keyof typeof CONTENT_CATEGORY_LABELS]}</div>
                      <div className="text-sm text-muted-foreground">
                        {categoryConfigs[cat].description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* File Upload */}
          <Card>
            <CardHeader>
              <CardTitle>File Upload</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {uploadedFiles.length === 0 ? (
                <FileUploadArea
                  onFileSelect={handleFileSelect}
                  acceptedTypes={config.acceptedTypes}
                  isDisabled={isUploading}
                />
              ) : (
                <div className="space-y-4">
                  {uploadedFiles.map((uploadedFile, index) => (
                    <FilePreview
                      key={index}
                      uploadedFile={uploadedFile}
                      onRemove={() => removeFile(index)}
                    />
                  ))}

                  <FileUploadArea
                    onFileSelect={handleFileSelect}
                    acceptedTypes={config.acceptedTypes}
                    isDisabled={isUploading}
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Metadata Form */}
          {hasCompletedUploads && (
            <Card>
              <CardHeader>
                <CardTitle>Content Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Title */}
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    {...register('title')}
                    placeholder="Enter a compelling title..."
                    className="mt-2"
                  />
                  {errors.title && (
                    <p className="text-sm text-red-500 mt-1">{errors.title.message}</p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    {...register('description')}
                    placeholder="Brief description of your content..."
                    className="mt-2"
                    rows={3}
                  />
                  {errors.description && (
                    <p className="text-sm text-red-500 mt-1">{errors.description.message}</p>
                  )}
                </div>

                {/* Author */}
                <div>
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    {...register('author')}
                    placeholder="Author name..."
                    className="mt-2"
                  />
                  {errors.author && (
                    <p className="text-sm text-red-500 mt-1">{errors.author.message}</p>
                  )}
                </div>

                {/* Cover Image */}
                <div>
                  <Label htmlFor="cover">Cover Image URL</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="cover"
                      {...register('coverUrl')}
                      placeholder="https://example.com/image.jpg"
                      className="flex-1"
                    />
                  </div>
                  {watchedCoverUrl && (
                    <div className="mt-2 relative w-32 h-44 rounded-lg overflow-hidden border border-border">
                      <img
                        src={watchedCoverUrl}
                        alt="Cover preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  {errors.coverUrl && (
                    <p className="text-sm text-red-500 mt-1">{errors.coverUrl.message}</p>
                  )}
                </div>

                {/* Tags */}
                <div>
                  <Label>Tags</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      placeholder="Add a tag..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addTag((e.target as HTMLInputElement).value);
                          (e.target as HTMLInputElement).value = '';
                        }
                      }}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        const input = document.querySelector('input[placeholder="Add a tag..."]') as HTMLInputElement;
                        if (input?.value) {
                          addTag(input.value);
                          input.value = '';
                        }
                      }}
                    >
                      Add
                    </Button>
                  </div>
                  {watchedTags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {watchedTags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="gap-1">
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="ml-1 hover:text-destructive"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                  {errors.tags && (
                    <p className="text-sm text-red-500 mt-1">{errors.tags.message}</p>
                  )}
                </div>

                {/* Newsletter-specific option */}
                {category === 'newsletter' && (
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div>
                      <Label>Subscriber Only</Label>
                      <p className="text-sm text-muted-foreground">
                        Only paying subscribers can read this
                      </p>
                    </div>
                    <Switch
                      checked={watch('isSubscriberOnly') || false}
                      onCheckedChange={(checked) => setValue('isSubscriberOnly', checked)}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Submit Button */}
          {hasCompletedUploads && (
            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createContentMutation.isPending}
              >
                {createContentMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Content
                  </>
                )}
              </Button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}