import { useState, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface SearchBarProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSearch: (query: string) => void
}

export function SearchBar({ open, onOpenChange, onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false)
        setQuery('')
      }
    }

    if (open) {
      document.addEventListener('keydown', handleEscape)
      // Focus the input when opened
      setTimeout(() => {
        const input = document.getElementById('search-input')
        if (input) input.focus()
      }, 100)
    }

    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, onOpenChange])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
      setQuery('')
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search-input"
                placeholder="Search books, highlights, notes..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10 pr-4 py-6 text-lg"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 transform -translate-y-1/2"
                onClick={() => {
                  setQuery('')
                  const input = document.getElementById('search-input')
                  if (input) input.focus()
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <Button type="submit" size="lg">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                onOpenChange(false)
                setQuery('')
              }}
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          </form>
          
          <div className="mt-4 text-sm text-muted-foreground">
            Tips: Use keywords to find books, highlights, or notes. Press Esc to close.
          </div>
        </div>
      </div>
    </div>
  )
}