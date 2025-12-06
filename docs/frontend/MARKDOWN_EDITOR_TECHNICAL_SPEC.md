# Markdown Editor Technical Specification
**Version:** 1.0  
**Date:** December 6, 2025  
**Status:** Draft  
**Target Completion:** Sprint 1, Week 2  

## Overview

This document provides detailed technical specifications for implementing a Markdown editor component for the ReadEra platform. The editor will enable users to create content directly in the browser without requiring file uploads, addressing the critical gap identified in the current implementation.

## Architecture Design

### Component Hierarchy

```text
MarkdownEditor (Root Component)
├── EditorContainer
│   ├── EditorToolbar
│   │   ├── FormattingGroup (Bold, Italic, Underline, Strikethrough)
│   │   ├── HeadingGroup (H1-H6)
│   │   ├── ListGroup (Ordered, Unordered)
│   │   ├── InsertGroup (Link, Image, Table, Code)
│   │   └── ActionGroup (Save, Preview Toggle)
│   ├── EditorSplitView
│   │   ├── EditorPanel
│   │   │   ├── CodeMirrorEditor (Primary editing area)
│   │   │   └── EditorStatusBar
│   │   └── PreviewPanel
│   │       ├── MarkdownPreview (ReactMarkdown rendering)
│   │       └── PreviewControls
│   └── EditorFooter
│       ├── WordCount
│       ├── CharacterCount
│       ├── SaveStatus
│       └── AutoSaveIndicator
└── ModalComponents
    ├── ImageUploadModal
    ├── LinkInsertModal
    └── TableCreatorModal
```

### State Management Architecture

```typescript
// Core editor state interface
interface EditorState {
  // Content state
  content: string;
  initialValue: string;
  isDirty: boolean;
  
  // UI state
  previewVisible: boolean;
  fullscreen: boolean;
  sidebarVisible: boolean;
  
  // Editor configuration
  config: EditorConfig;
  
  // Save state
  isSaving: boolean;
  lastSaved?: string;
  autoSaveEnabled: boolean;
  autoSaveInterval: number;
  
  // Error state
  error?: string;
  validationErrors: string[];
  
  // Selection state
  selection: {
    start: number;
    end: number;
    text: string;
  };
}

// Editor configuration
interface EditorConfig {
  theme: 'light' | 'dark' | 'sepia';
  fontSize: number;
  fontFamily: string;
  lineHeight: number;
  tabSize: number;
  lineNumbers: boolean;
  lineWrapping: boolean;
  spellCheck: boolean;
  autoSave: boolean;
  autoSaveInterval: number;
  wordWrap: boolean;
  showInvisibles: boolean;
}
```

## Dependencies and Libraries

### Core Dependencies

```json
{
  "dependencies": {
    "codemirror": "^5.65.0",
    "react-markdown": "^10.1.0",
    "react-syntax-highlighter": "^15.5.0",
    "@types/react-syntax-highlighter": "^15.5.0",
    "rehype-raw": "^7.0.0",
    "remark-gfm": "^4.0.0",
    "remark-breaks": "^3.0.0"
  },
  "devDependencies": {
    "@types/codemirror": "^5.65.8"
  }
}
```

### Library Selection Rationale

#### CodeMirror 5 vs Alternatives

| Feature | CodeMirror 5 | Monaco Editor | TipTap | Quill |
|---------|-------------|---------------|--------|-------|
| Bundle Size | ~500KB | ~1.2MB | ~400KB | ~200KB |
| Markdown Support | Excellent | Good | Excellent | Limited |
| Syntax Highlighting | Excellent | Excellent | Good | Good |
| Customization | High | Medium | High | High |
| Performance | Good | Excellent | Good | Excellent |
| Learning Curve | Medium | Steep | Easy | Easy |

**Decision:** CodeMirror 5 provides the best balance of features, performance, and bundle size for our needs.

#### React Markdown vs Alternatives

| Feature | react-markdown | markdown-it | marked.js | remarkable |
|---------|---------------|-------------|-----------|------------|
| Bundle Size | ~50KB | ~30KB | ~25KB | ~40KB |
| Security | Excellent | Good | Good | Good |
| Customization | High | High | Medium | Medium |
| Performance | Good | Excellent | Excellent | Good |
| React Integration | Native | Requires wrapper | Requires wrapper | Requires wrapper |

**Decision:** react-markdown provides excellent security and React integration.

## Component Implementation

### 1. MarkdownEditor Root Component

```typescript
import React, { useState, useEffect, useRef } from 'react';
import { EditorState, EditorConfig } from './types';
import { EditorToolbar } from './EditorToolbar';
import { EditorSplitView } from './EditorSplitView';
import { EditorFooter } from './EditorFooter';
import { useAutoSave } from './hooks/useAutoSave';
import { useMarkdownShortcuts } from './hooks/useMarkdownShortcuts';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  onSave?: (value: string) => void;
  placeholder?: string;
  height?: string;
  readOnly?: boolean;
  config?: Partial<EditorConfig>;
  autoSave?: boolean;
  autoSaveInterval?: number;
  showPreview?: boolean;
  className?: string;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  onSave,
  placeholder = "Start writing your content here...",
  height = "600px",
  readOnly = false,
  config: userConfig,
  autoSave = true,
  autoSaveInterval = 30000,
  showPreview = true,
  className = ""
}) => {
  const [state, setState] = useState<EditorState>({
    content: value,
    initialValue: value,
    isDirty: false,
    previewVisible: showPreview,
    fullscreen: false,
    sidebarVisible: false,
    config: {
      theme: 'light',
      fontSize: 14,
      fontFamily: 'Inter, system-ui, sans-serif',
      lineHeight: 1.6,
      tabSize: 2,
      lineNumbers: true,
      lineWrapping: true,
      spellCheck: true,
      autoSave: autoSave,
      autoSaveInterval: autoSaveInterval,
      wordWrap: true,
      showInvisibles: false,
      ...userConfig
    },
    isSaving: false,
    autoSaveEnabled: autoSave,
    autoSaveInterval: autoSaveInterval,
    validationErrors: [],
    selection: { start: 0, end: 0, text: '' }
  });

  // Auto-save hook
  const { isSaving, lastSaved, saveContent } = useAutoSave({
    content: state.content,
    onSave,
    interval: state.autoSaveInterval,
    enabled: state.autoSaveEnabled
  });

  // Markdown shortcuts hook
  const { handleKeyDown, insertMarkdown } = useMarkdownShortcuts({
    onInsert: (markdown) => {
      setState(prev => ({
        ...prev,
        content: prev.content + markdown,
        isDirty: true
      }));
    }
  });

  // Update state when props change
  useEffect(() => {
    setState(prev => ({
      ...prev,
      content: value,
      initialValue: value,
      isDirty: value !== prev.initialValue
    }));
  }, [value]);

  // Update saving state
  useEffect(() => {
    setState(prev => ({ ...prev, isSaving }));
  }, [isSaving]);

  // Update last saved time
  useEffect(() => {
    setState(prev => ({ ...prev, lastSaved }));
  }, [lastSaved]);

  const handleContentChange = (newContent: string) => {
    setState(prev => ({
      ...prev,
      content: newContent,
      isDirty: newContent !== prev.initialValue
    }));
    onChange(newContent);
  };

  const handleTogglePreview = () => {
    setState(prev => ({ ...prev, previewVisible: !prev.previewVisible }));
  };

  const handleSave = async () => {
    setState(prev => ({ ...prev, isSaving: true }));
    try {
      await saveContent();
      setState(prev => ({ ...prev, isDirty: false }));
    } catch (error) {
      console.error('Save failed:', error);
    } finally {
      setState(prev => ({ ...prev, isSaving: false }));
    }
  };

  return (
    <div className={`markdown-editor ${className}`} style={{ height }}>
      <EditorToolbar
        config={state.config}
        onConfigChange={(newConfig) => setState(prev => ({ ...prev, config: { ...prev.config, ...newConfig } }))}
        onTogglePreview={handleTogglePreview}
        onSave={handleSave}
        isSaving={state.isSaving}
        isDirty={state.isDirty}
        previewVisible={state.previewVisible}
      />
      
      <EditorSplitView
        content={state.content}
        onChange={handleContentChange}
        previewVisible={state.previewVisible}
        config={state.config}
        readOnly={readOnly}
        placeholder={placeholder}
      />
      
      <EditorFooter
        content={state.content}
        config={state.config}
        isSaving={state.isSaving}
        lastSaved={state.lastSaved}
        isDirty={state.isDirty}
        selection={state.selection}
      />
    </div>
  );
};
```

### 2. EditorToolbar Component

```typescript
import React from 'react';
import { ToolbarButton } from './ToolbarButton';
import { HeadingSelector } from './HeadingSelector';
import { FormatGroup } from './FormatGroup';
import { InsertGroup } from './InsertGroup';
import { ActionGroup } from './ActionGroup';

interface EditorToolbarProps {
  config: EditorConfig;
  onConfigChange: (config: Partial<EditorConfig>) => void;
  onTogglePreview: () => void;
  onSave: () => void;
  isSaving: boolean;
  isDirty: boolean;
  previewVisible: boolean;
}

export const EditorToolbar: React.FC<EditorToolbarProps> = ({
  config,
  onConfigChange,
  onTogglePreview,
  onSave,
  isSaving,
  isDirty,
  previewVisible
}) => {
  return (
    <div className="editor-toolbar border-b bg-background">
      <div className="flex items-center justify-between p-2">
        <div className="flex items-center gap-2">
          <FormatGroup />
          <HeadingSelector />
          <InsertGroup />
        </div>
        
        <div className="flex items-center gap-2">
          <ActionGroup
            onSave={onSave}
            onTogglePreview={onTogglePreview}
            isSaving={isSaving}
            isDirty={isDirty}
            previewVisible={previewVisible}
          />
        </div>
      </div>
    </div>
  );
};
```

### 3. EditorSplitView Component

```typescript
import React, { useState, useRef } from 'react';
import CodeMirror from 'codemirror';
import 'codemirror/mode/markdown/markdown';
import 'codemirror/mode/gfm/gfm';
import 'codemirror/addon/edit/continuelist';
import 'codemirror/addon/selection/active-line';
import 'codemirror/addon/display/placeholder';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';

interface EditorSplitViewProps {
  content: string;
  onChange: (content: string) => void;
  previewVisible: boolean;
  config: EditorConfig;
  readOnly: boolean;
  placeholder: string;
}

export const EditorSplitView: React.FC<EditorSplitViewProps> = ({
  content,
  onChange,
  previewVisible,
  config,
  readOnly,
  placeholder
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [editorInstance, setEditorInstance] = useState<CodeMirror.EditorFromTextArea | null>(null);

  // Initialize CodeMirror
  useEffect(() => {
    if (editorRef.current && !editorInstance) {
      const instance = CodeMirror.fromTextArea(editorRef.current, {
        mode: 'gfm',
        lineNumbers: config.lineNumbers,
        lineWrapping: config.lineWrapping,
        styleActiveLine: true,
        tabSize: config.tabSize,
        indentUnit: config.tabSize,
        theme: config.theme === 'dark' ? 'material' : 'default',
        readOnly: readOnly ? 'nocursor' : false,
        placeholder: placeholder,
        spellcheck: config.spellCheck,
        extraKeys: {
          'Cmd-S': () => {},
          'Ctrl-S': () => {},
          'Tab': 'indentMore',
          'Shift-Tab': 'indentLess'
        }
      });

      // Handle content changes
      instance.on('change', (cm) => {
        onChange(cm.getValue());
      });

      // Handle selection changes
      instance.on('cursorActivity', (cm) => {
        const doc = cm.getDoc();
        const start = doc.indexFromPos(doc.getCursor('start'));
        const end = doc.indexFromPos(doc.getCursor('end'));
        const text = doc.getSelection();
        
        // Update selection state (you'll need to pass this up via callback)
      });

      setEditorInstance(instance);
    }

    return () => {
      if (editorInstance) {
        editorInstance.toTextArea();
      }
    };
  }, []);

  // Update editor when content changes from outside
  useEffect(() => {
    if (editorInstance && editorInstance.getValue() !== content) {
      editorInstance.setValue(content);
    }
  }, [content]);

  // Update editor config
  useEffect(() => {
    if (editorInstance) {
      editorInstance.setOption('lineNumbers', config.lineNumbers);
      editorInstance.setOption('lineWrapping', config.lineWrapping);
      editorInstance.setOption('theme', config.theme === 'dark' ? 'material' : 'default');
      editorInstance.setOption('spellcheck', config.spellCheck);
    }
  }, [config]);

  return (
    <div className="editor-split-view flex h-full">
      {/* Editor Panel */}
      <div className={`editor-panel ${previewVisible ? 'w-1/2' : 'w-full'}`}>
        <div ref={editorRef} className="h-full">
          <textarea defaultValue={content} style={{ display: 'none' }} />
        </div>
      </div>

      {/* Preview Panel */}
      {previewVisible && (
        <div className="preview-panel w-1/2 border-l bg-muted">
          <div className="p-4 h-full overflow-auto">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
              className="prose max-w-none"
            >
              {content || placeholder}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};
```

## Hooks Implementation

### 1. useAutoSave Hook

```typescript
import { useEffect, useRef } from 'react';

interface UseAutoSaveOptions {
  content: string;
  onSave?: (content: string) => Promise<void> | void;
  interval: number;
  enabled: boolean;
}

export const useAutoSave = ({ content, onSave, interval, enabled }: UseAutoSaveOptions) => {
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const lastSavedContentRef = useRef<string>('');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const saveContent = async () => {
    if (!enabled || !onSave) return;
    
    setIsSaving(true);
    try {
      await onSave(content);
      lastSavedContentRef.current = content;
      setLastSaved(new Date());
    } catch (error) {
      console.error('Auto-save failed:', error);
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => {
    if (!enabled || !onSave) return;

    // Clear existing timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Set up new timer
    timerRef.current = setInterval(() => {
      if (content !== lastSavedContentRef.current) {
        saveContent();
      }
    }, interval);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [content, enabled, interval, onSave]);

  return { isSaving, lastSaved, saveContent };
};
```

### 2. useMarkdownShortcuts Hook

```typescript
import { useCallback } from 'react';

interface UseMarkdownShortcutsOptions {
  onInsert: (markdown: string) => void;
}

export const useMarkdownShortcuts = ({ onInsert }: UseMarkdownShortcutsOptions) => {
  const insertMarkdown = useCallback((markdown: string, selection?: string) => {
    onInsert(markdown);
  }, [onInsert]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    // Ctrl/Cmd + B for bold
    if ((event.ctrlKey || event.metaKey) && event.key === 'b') {
      event.preventDefault();
      insertMarkdown('****', 'bold text');
    }

    // Ctrl/Cmd + I for italic
    if ((event.ctrlKey || event.metaKey) && event.key === 'i') {
      event.preventDefault();
      insertMarkdown('**', 'italic text');
    }

    // Ctrl/Cmd + K for link
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
      event.preventDefault();
      insertMarkdown('[](url)', 'link text');
    }

    // Ctrl/Cmd + Shift + K for code
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'K') {
      event.preventDefault();
      insertMarkdown('``', 'code');
    }
  }, [insertMarkdown]);

  return { handleKeyDown, insertMarkdown };
};
```

## API Integration

### API Client Extensions

```typescript
// Add to api-client.ts
export interface MarkdownContent {
  content: string;
  contentType: 'markdown';
  updatedAt: string;
}

class ApiClient {
  async saveMarkdownContent(contentId: string, data: MarkdownContent): Promise<MarkdownContent> {
    return this.request(`${API_ENDPOINTS.CONTENT.BASE}/${contentId}/content`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getMarkdownContent(contentId: string): Promise<MarkdownContent> {
    return this.request(`${API_ENDPOINTS.CONTENT.BASE}/${contentId}/content`);
  }

  async updateMarkdownContent(contentId: string, data: Partial<MarkdownContent>): Promise<MarkdownContent> {
    return this.request(`${API_ENDPOINTS.CONTENT.BASE}/${contentId}/content`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async publishMarkdownContent(contentId: string): Promise<Content> {
    return this.request(`${API_ENDPOINTS.CONTENT.BASE}/${contentId}/publish`, {
      method: 'POST',
    });
  }
}
```

### State Management Integration

```typescript
// Add to content-store.ts
interface ContentState {
  markdownContent: MarkdownContent | null;
  isSavingMarkdown: boolean;
  markdownError: string | null;
}

const useContentStore = create<ContentState & ContentActions>((set, get) => ({
  markdownContent: null,
  isSavingMarkdown: false,
  markdownError: null,

  saveMarkdownContent: async (contentId: string, content: string) => {
    set({ isSavingMarkdown: true, markdownError: null });
    try {
      const result = await api.saveMarkdownContent(contentId, {
        content,
        contentType: 'markdown',
        updatedAt: new Date().toISOString()
      });
      set({ markdownContent: result, isSavingMarkdown: false });
      return result;
    } catch (error) {
      set({ 
        markdownError: error instanceof Error ? error.message : 'Save failed',
        isSavingMarkdown: false 
      });
      throw error;
    }
  },

  loadMarkdownContent: async (contentId: string) => {
    try {
      const result = await api.getMarkdownContent(contentId);
      set({ markdownContent: result });
      return result;
    } catch (error) {
      console.error('Failed to load markdown content:', error);
      throw error;
    }
  }
}));
```

## Styling and Theming

### CSS-in-JS Styles

```typescript
import { createGlobalStyle } from 'styled-components';

export const EditorStyles = createGlobalStyle`
  .markdown-editor {
    border: 1px solid hsl(var(--border));
    border-radius: 0.5rem;
    overflow: hidden;
    background: hsl(var(--background));
    color: hsl(var(--foreground));
  }

  .editor-toolbar {
    background: hsl(var(--background));
  }

  .editor-split-view {
    .editor-panel {
      transition: width 0.2s ease;
    }

    .preview-panel {
      .prose {
        font-size: ${props => props.theme.fontSize}px;
        line-height: ${props => props.theme.lineHeight};
        font-family: ${props => props.theme.fontFamily};
      }
    }
  }

  /* CodeMirror customizations */
  .CodeMirror {
    height: 100%;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    font-size: 14px;
    line-height: 1.6;
  }

  .CodeMirror-scroll {
    overflow: auto;
  }

  .CodeMirror-focused .CodeMirror-selected {
    background: hsl(var(--primary) / 0.2);
  }

  /* Markdown preview styles */
  .prose {
    h1, h2, h3, h4, h5, h6 {
      margin-top: 1.5em;
      margin-bottom: 0.5em;
      line-height: 1.25;
      font-weight: 600;
    }

    p {
      margin-bottom: 1em;
      line-height: 1.6;
    }

    code {
      background: hsl(var(--muted));
      padding: 0.2em 0.4em;
      border-radius: 0.25rem;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    }

    pre {
      background: hsl(var(--muted));
      padding: 1rem;
      border-radius: 0.5rem;
      overflow: auto;
    }

    blockquote {
      border-left: 4px solid hsl(var(--primary));
      margin: 1em 0;
      padding: 0.5em 1em;
      background: hsl(var(--muted));
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1em 0;
    }

    th, td {
      border: 1px solid hsl(var(--border));
      padding: 0.5em;
      text-align: left;
    }
  }
`;
```

## Performance Optimization

### Virtualization for Long Documents

```typescript
import { FixedSizeList as List } from 'react-window';

interface VirtualizedEditorProps {
  content: string;
  onChange: (content: string) => void;
}

export const VirtualizedEditor: React.FC<VirtualizedEditorProps> = ({ content, onChange }) => {
  const lines = content.split('\n');
  
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style}>
      <span className="line-number">{index + 1}</span>
      <span className="line-content">{lines[index]}</span>
    </div>
  );

  return (
    <List
      height={600}
      itemCount={lines.length}
      itemSize={24}
      className="virtualized-editor"
    >
      {Row}
    </List>
  );
};
```

### Debounced Updates

```typescript
import { useCallback } from 'react';
import { debounce } from 'lodash';

export const useDebouncedCallback = <T extends (...args: any[]) => void>(
  callback: T,
  delay: number
): T => {
  return useCallback(
    debounce(callback, delay),
    [callback, delay]
  );
};
```

## Testing Strategy

### Unit Tests

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MarkdownEditor } from './MarkdownEditor';
import { vi } from 'vitest';

describe('MarkdownEditor', () => {
  it('renders with initial content', () => {
    render(<MarkdownEditor value="# Hello World" onChange={() => {}} />);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('updates content when typing', () => {
    const onChange = vi.fn();
    render(<MarkdownEditor value="" onChange={onChange} />);
    
    const editor = screen.getByRole('textbox');
    fireEvent.change(editor, { target: { value: '# Test' } });
    
    expect(onChange).toHaveBeenCalledWith('# Test');
  });

  it('toggles preview', () => {
    render(<MarkdownEditor value="# Test" onChange={() => {}} />);
    
    const toggleButton = screen.getByText('Preview');
    fireEvent.click(toggleButton);
    
    expect(screen.queryByText('Test')).not.toBeInTheDocument();
  });
});
```

### Integration Tests

```typescript
describe('MarkdownEditor Integration', () => {
  it('saves content automatically', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    render(
      <MarkdownEditor 
        value="# Test" 
        onChange={() => {}} 
        onSave={onSave}
        autoSave={true}
        autoSaveInterval={100}
      />
    );

    await waitFor(() => {
      expect(onSave).toHaveBeenCalled();
    }, { timeout: 200 });
  });

  it('handles API errors gracefully', async () => {
    const onSave = vi.fn().mockRejectedValue(new Error('API Error'));
    const { container } = render(
      <MarkdownEditor 
        value="# Test" 
        onChange={() => {}} 
        onSave={onSave}
      />
    );

    // Trigger save
    const saveButton = container.querySelector('[data-testid="save-button"]');
    fireEvent.click(saveButton!);

    await waitFor(() => {
      expect(container).toHaveTextContent('Save failed');
    });
  });
});
```

### E2E Tests

```typescript
import { test, expect } from '@playwright/test';

test('markdown editor workflow', async ({ page }) => {
  await page.goto('/create');
  
  // Switch to markdown mode
  await page.click('[data-testid="markdown-mode"]');
  
  // Type content
  await page.fill('[data-testid="editor"]', '# My Article\n\nThis is a test article.');
  
  // Check preview
  await page.click('[data-testid="toggle-preview"]');
  await expect(page.locator('[data-testid="preview"]')).toContainText('My Article');
  
  // Save content
  await page.click('[data-testid="save-button"]');
  await expect(page.locator('[data-testid="save-status"]')).toContainText('Saved');
});
```

## Accessibility Considerations

### Keyboard Navigation

```typescript
const handleKeyDown = (event: React.KeyboardEvent) => {
  // Ctrl/Cmd + S to save
  if ((event.ctrlKey || event.metaKey) && event.key === 's') {
    event.preventDefault();
    handleSave();
  }

  // Ctrl/Cmd + Enter to preview
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    handleTogglePreview();
  }

  // Alt + Left/Right to navigate
  if (event.altKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
    event.preventDefault();
    // Handle navigation
  }
};
```

### Screen Reader Support

```typescript
const EditorAccessibility = () => (
  <div>
    <div role="status" aria-live="polite">
      {isSaving ? 'Saving content...' : 'Content saved'}
    </div>
    
    <div aria-live="polite">
      Word count: {wordCount}, Character count: {characterCount}
    </div>
  </div>
);
```

## Security Considerations

### Content Sanitization

```typescript
import DOMPurify from 'dompurify';

const sanitizeMarkdown = (content: string) => {
  // Sanitize HTML in markdown
  return DOMPurify.sanitize(content, {
    ALLOWED_TAGS: ['a', 'code', 'pre', 'strong', 'em', 'blockquote', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: ['href', 'title'],
    ALLOW_DATA_ATTR: false
  });
};
```

### XSS Prevention

```typescript
const MarkdownPreview = ({ content }: { content: string }) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={{
        // Custom component to handle links safely
        a: ({ href, children, ...props }) => (
          <a 
            href={href} 
            target="_blank" 
            rel="noopener noreferrer"
            {...props}
          >
            {children}
          </a>
        ),
        // Prevent script injection
        script: () => null
      }}
    >
      {content}
    </ReactMarkdown>
  );
};
```

## Browser Compatibility

### Supported Browsers

- **Chrome:** 90+ (Latest 2 versions)
- **Firefox:** 88+ (Latest 2 versions)
- **Safari:** 14+ (Latest 2 versions)
- **Edge:** 90+ (Latest 2 versions)

### Polyfills

```typescript
// For older browser support
import 'core-js/stable';
import 'regenerator-runtime/runtime';

// CodeMirror polyfills
import 'codemirror/lib/codemirror.css';
import 'codemirror/theme/material.css';
```

## Deployment Considerations

### Bundle Size Optimization

```javascript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
});
```

### CDN Integration

```html
<!-- For CodeMirror themes and modes -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.0/codemirror.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.0/codemirror.min.js"></script>
```

## Conclusion

This technical specification provides a comprehensive blueprint for implementing a robust, feature-rich Markdown editor for the ReadEra platform. The implementation focuses on:

- **User Experience:** Intuitive interface with real-time preview and auto-save
- **Performance:** Optimized rendering and efficient updates
- **Accessibility:** Full keyboard navigation and screen reader support
- **Security:** Content sanitization and XSS prevention
- **Maintainability:** Clean architecture and comprehensive testing

The editor will seamlessly integrate with the existing Create page and provide users with a powerful content creation tool that rivals professional writing applications.

---

**Document Version:** 1.0  
**Last Updated:** December 6, 2025  
**Next Review Date:** December 20, 2025  
**Owner:** ReadEra Frontend Team  
**Approval Status:** Draft - Pending Review
