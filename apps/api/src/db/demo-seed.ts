import { drizzle } from 'drizzle-orm/d1'
import * as schema from './schema.ts'
import { eq } from 'drizzle-orm';
import { HashService } from '../lib/hash'
import type { Database } from './index'
import type { D1Database } from '@cloudflare/workers-types'

/**
 * Demo seed script for creating test accounts with realistic data
 * This creates specific demo users for testing the readwise-web application
 */
async function seedDemoData(db: Database) {
  console.log('Starting demo data seed...')

  try {
    // Clear existing demo data first (optional - uncomment if needed)
    // await clearDemoData(db)

    // Create demo users
    console.log('Creating demo users...')
    const demoUsers = await createDemoUsers(db)

    // Create demo content
    console.log('Creating demo content...')
    const demoContent = await createDemoContent(db, demoUsers)

    // Create chapters for content
    console.log('Creating demo chapters...')
    await createDemoChapters(db, demoContent)

    // Create reading progress
    console.log('Creating reading progress...')
    await createDemoProgress(db, demoUsers, demoContent)

    // Create highlights
    console.log('Creating highlights...')
    await createDemoHighlights(db, demoUsers, demoContent)

    // Create bookmarks
    console.log('Creating bookmarks...')
    await createDemoBookmarks(db, demoUsers, demoContent)

    // Create ratings and reviews
    console.log('Creating ratings...')
    await createDemoRatings(db, demoUsers, demoContent)

    console.log('Demo data seeding completed successfully!')
    console.log('\nDemo Accounts Created:')
    console.log('======================')
    demoUsers.forEach(user => {
      if (user) {
        console.log(`- ${user.displayName} (${user.email}) - Password: demo123`)
        console.log(`  Role: ${user.role}, Tier: ${user.tier}`)
      }
    })

  } catch (error) {
    console.error('Error seeding demo data:', error)
    throw error
  }
}

/**
 * Create demo users with specific profiles
 */
async function createDemoUsers(db: Database) {
  const users = []

  // Admin User - Full access, extensive reading history
  const adminPassword = await HashService.hashPassword('demo123')
  const admin = await db.insert(schema.users).values({
    id: 'demo-admin-001',
    username: 'admin_demo',
    email: 'admin@readwise-demo.com',
    passwordHash: adminPassword.hash,
    displayName: 'Alex Administrator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    role: 'admin',
    isActive: true,
    isVerified: true,
    tier: 'enterprise',
    preferences: {
      theme: 'dark',
      language: 'en',
      notifications: {
        email: true,
        push: true,
        inApp: true
      },
      reading: {
        fontSize: 16,
        fontFamily: 'Georgia',
        lineHeight: 1.6,
        theme: 'sepia',
        autoSaveProgress: true
      },
      privacy: {
        profileVisibility: 'public',
        showReadingActivity: true,
        allowDataCollection: true
      }
    },
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date(),
    lastLoginAt: new Date(),
    metadata: {
      bio: 'Platform administrator and avid reader. Testing all features extensively.',
      favoriteGenres: ['Science Fiction', 'Technology', 'Business'],
      readingGoal: 50,
      joinedFrom: 'demo'
    }
  }).returning()
  users.push(admin[0])

  // Regular User - Standard user with personal library
  const regularPassword = await HashService.hashPassword('demo123')
  const regular = await db.insert(schema.users).values({
    id: 'demo-user-001',
    username: 'reader_demo',
    email: 'reader@readwise-demo.com',
    passwordHash: regularPassword.hash,
    displayName: 'Sarah Reader',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    role: 'user',
    isActive: true,
    isVerified: true,
    tier: 'premium',
    preferences: {
      theme: 'light',
      language: 'en',
      notifications: {
        email: true,
        push: false,
        inApp: true
      },
      reading: {
        fontSize: 14,
        fontFamily: 'Arial',
        lineHeight: 1.5,
        theme: 'default',
        autoSaveProgress: true
      },
      privacy: {
        profileVisibility: 'public',
        showReadingActivity: true,
        allowDataCollection: true
      }
    },
    createdAt: new Date('2024-03-20'),
    updatedAt: new Date(),
    lastLoginAt: new Date(),
    metadata: {
      bio: 'Book lover and technology enthusiast. Always reading something new.',
      favoriteGenres: ['Fiction', 'Biography', 'Self-Help'],
      readingGoal: 24,
      joinedFrom: 'demo'
    }
  }).returning()
  users.push(regular[0])

  // New User - Recently registered, minimal data
  const newUserPassword = await HashService.hashPassword('demo123')
  const newUser = await db.insert(schema.users).values({
    id: 'demo-new-001',
    username: 'newbie_demo',
    email: 'newbie@readwise-demo.com',
    passwordHash: newUserPassword.hash,
    displayName: 'Jordan Newbie',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan',
    role: 'user',
    isActive: true,
    isVerified: false,
    tier: 'free',
    preferences: {
      theme: 'system',
      language: 'en',
      notifications: {
        email: true,
        push: true,
        inApp: true
      },
      reading: {
        fontSize: 16,
        fontFamily: 'Times New Roman',
        lineHeight: 1.6,
        theme: 'default',
        autoSaveProgress: true
      },
      privacy: {
        profileVisibility: 'private',
        showReadingActivity: false,
        allowDataCollection: false
      }
    },
    createdAt: new Date(), // Just registered
    updatedAt: new Date(),
    lastLoginAt: new Date(),
    metadata: {
      bio: 'New to the platform, exploring different types of content.',
      favoriteGenres: ['Mystery', 'Adventure'],
      readingGoal: 12,
      joinedFrom: 'demo'
    }
  }).returning()
  users.push(newUser[0])

  return users
}

/**
 * Create demo content for different user types
 */
async function createDemoContent(db: Database, users: any[]) {
  const content = []
  const admin = users.find(u => u.role === 'admin')
  const regular = users.find(u => u.role === 'user' && u.tier === 'premium')
  const newUser = users.find(u => u.tier === 'free')

  // Admin's content - diverse collection
  const adminContent = [
    {
      title: 'The Phoenix Project',
      author: 'Gene Kim, Kevin Behr, George Spafford',
      type: 'book',
      genre: 'Technology',
      description: 'A novel about IT, DevOps, and helping your organization win.',
      isPublic: true,
      isPremium: false,
      createdBy: admin.id
    },
    {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      type: 'book',
      genre: 'Technology',
      description: 'A handbook of agile software craftsmanship.',
      isPublic: true,
      isPremium: true,
      price: 29.99,
      createdBy: admin.id
    },
    {
      title: 'The Lean Startup',
      author: 'Eric Ries',
      type: 'book',
      genre: 'Business',
      description: 'How today\'s entrepreneurs use continuous innovation to create radically successful businesses.',
      isPublic: true,
      isPremium: false,
      createdBy: admin.id
    },
    {
      title: 'Weekly Tech Newsletter',
      author: 'TechCrunch',
      type: 'article',
      genre: 'Technology',
      description: 'Latest technology news and trends.',
      isPublic: true,
      isPremium: false,
      createdBy: admin.id
    }
  ]

  // Regular user's content
  const regularContent = [
    {
      title: 'Dune',
      author: 'Frank Herbert',
      type: 'book',
      genre: 'Science Fiction',
      description: 'A science fiction epic set in a distant future.',
      isPublic: true,
      isPremium: false,
      createdBy: regular.id
    },
    {
      title: 'Sapiens: A Brief History of Humankind',
      author: 'Yuval Noah Harari',
      type: 'book',
      genre: 'History',
      description: 'From animals to gods: a brief history of humankind.',
      isPublic: true,
      isPremium: false,
      createdBy: regular.id
    },
    {
      title: 'Atomic Habits',
      author: 'James Clear',
      type: 'book',
      genre: 'Self-Help',
      description: 'An easy and proven way to build good habits and break bad ones.',
      isPublic: true,
      isPremium: false,
      createdBy: regular.id
    }
  ]

  // New user's content (minimal)
  const newUserContent = [
    {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      type: 'book',
      genre: 'Fiction',
      description: 'A classic American novel set in the Jazz Age.',
      isPublic: true,
      isPremium: false,
      createdBy: newUser.id
    }
  ]

  const allContent = [...adminContent, ...regularContent, ...newUserContent]

  for (let i = 0; i < allContent.length; i++) {
    const item = allContent[i]
    if (!item) continue
    const contentItem = await db.insert(schema.content).values({
      id: `demo-content-${String(i + 1).padStart(3, '0')}`,
      title: item.title,
      description: item.description,
      author: item.author,
      language: 'en',
      genre: item.genre,
      tags: ['demo', item.genre.toLowerCase()],
      isPublic: item.isPublic,
      isPremium: item.isPremium,
      price: (item as any).price,
      coverImage: `https://picsum.photos/300/400?random=${i + 1}`,
      fileType: item.type === 'book' ? 'epub' : 'html',
      fileSize: Math.floor(Math.random() * 5000000) + 100000,
      pageCount: item.type === 'book' ? Math.floor(Math.random() * 400) + 50 : null,
      wordCount: Math.floor(Math.random() * 100000) + 10000,
      rating: Math.floor(Math.random() * 2) + 3 + Math.random(), // 3.0-5.0
      ratingsCount: Math.floor(Math.random() * 1000) + 100,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000), // Last 90 days
      updatedAt: new Date()
    }).returning()
    content.push(contentItem[0])
  }

  return content
}

/**
 * Create chapters for book content
 */
async function createDemoChapters(db: Database, content: any[]) {
  const chapters = []
  const books = content.filter(c => c.type === 'book')

  for (const book of books) {
    const chapterCount = Math.floor(Math.random() * 15) + 5 // 5-20 chapters
    for (let i = 1; i <= chapterCount; i++) {
      const chapter = await db.insert(schema.chapters).values({
        id: `demo-chapter-${book.id}-${i}`,
        contentId: book.id,
        title: `Chapter ${i}: ${['Introduction', 'Background', 'Analysis', 'Implementation', 'Case Study', 'Conclusion', 'Summary', 'Appendix'][Math.floor(Math.random() * 8)]}`,
        content: `This is the content of chapter ${i} of ${book.title}. It contains detailed information about the topic.`,
        order: i,
        wordCount: Math.floor(Math.random() * 5000) + 1000,
        createdAt: new Date(),
        updatedAt: new Date()
      }).returning()
      chapters.push(chapter[0])
    }
  }

  return chapters
}

/**
 * Create reading progress for users
 */
async function createDemoProgress(db: Database, users: any[], content: any[]) {
  const progress = []

  for (const user of users) {
    const userContent = content.filter(c => c.createdBy !== user.id)
    const selectedContent = userContent.slice(0, Math.floor(Math.random() * 5) + 2) // 2-6 books

    for (const contentItem of selectedContent) {
      const isBook = contentItem.type === 'book'
      const totalPages = isBook ? contentItem.pageCount : Math.floor(contentItem.wordCount / 300)
      const currentPage = Math.floor(Math.random() * totalPages * 0.8) + 1 // 1-80% progress
      const completed = Math.random() > 0.7 // 30% chance of completion

      const progressEntry = await db.insert(schema.progress).values({
        id: `demo-progress-${user.id}-${contentItem.id}`,
        userId: user.id,
        contentId: contentItem.id,
        currentChapterId: isBook ? `demo-chapter-${contentItem.id}-${Math.floor(currentPage / 10) + 1}` : null,
        currentPage: isBook ? currentPage : null,
        currentWord: !isBook ? currentPage * 300 : null,
        progressPercentage: Math.floor((currentPage / totalPages) * 100),
        isCompleted: completed,
        completedAt: completed ? new Date() : null,
        lastReadAt: new Date(Date.now() - Math.floor(Math.random() * 7) * 24 * 60 * 60 * 1000), // Last 7 days
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000), // Last 30 days
        updatedAt: new Date()
      }).returning()
      progress.push(progressEntry[0])
    }
  }

  return progress
}

/**
 * Create highlights for content
 */
async function createDemoHighlights(db: Database, users: any[], content: any[]) {
  const highlights = []

  for (const user of users) {
    const userContent = content.filter(c => c.createdBy !== user.id)
    const selectedContent = userContent.slice(0, Math.floor(Math.random() * 3) + 1) // 1-3 books

    for (const contentItem of selectedContent) {
      const highlightCount = Math.floor(Math.random() * 10) + 2 // 2-12 highlights per book

      for (let i = 0; i < highlightCount; i++) {
        const isBook = contentItem.type === 'book'
        const position = isBook
          ? Math.floor(Math.random() * contentItem.pageCount)
          : Math.floor(Math.random() * contentItem.wordCount)

        const highlight = await db.insert(schema.highlights).values({
          id: `demo-highlight-${user.id}-${contentItem.id}-${i}`,
          userId: user.id,
          contentId: contentItem.id,
          chapterId: isBook ? `demo-chapter-${contentItem.id}-${Math.floor(position / 10) + 1}` : null,
          page: isBook ? position : null,
          word: !isBook ? position : null,
          text: `This is a highlighted text from ${contentItem.title}. It contains important information.`,
          note: Math.random() > 0.5 ? `Personal note about this highlight in ${contentItem.title}.` : null,
          color: ['yellow', 'green', 'blue', 'pink', 'purple'][Math.floor(Math.random() * 5)],
          createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000),
          updatedAt: new Date()
        }).returning()
        highlights.push(highlight[0])
      }
    }
  }

  return highlights
}

/**
 * Create bookmarks for content
 */
async function createDemoBookmarks(db: Database, users: any[], content: any[]) {
  const bookmarks = []

  for (const user of users) {
    const userContent = content.filter(c => c.createdBy !== user.id)
    const selectedContent = userContent.slice(0, Math.floor(Math.random() * 4) + 1) // 1-4 books

    for (const contentItem of selectedContent) {
      const bookmarkCount = Math.floor(Math.random() * 5) + 1 // 1-5 bookmarks per book

      for (let i = 0; i < bookmarkCount; i++) {
        const isBook = contentItem.type === 'book'
        const position = isBook
          ? Math.floor(Math.random() * contentItem.pageCount)
          : Math.floor(Math.random() * contentItem.wordCount)

        const bookmark = await db.insert(schema.bookmarks).values({
          id: `demo-bookmark-${user.id}-${contentItem.id}-${i}`,
          userId: user.id,
          contentId: contentItem.id,
          chapterId: isBook ? `demo-chapter-${contentItem.id}-${Math.floor(position / 10) + 1}` : null,
          page: isBook ? position : null,
          word: !isBook ? position : null,
          note: `Bookmark note for ${contentItem.title}.`,
          createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000),
          updatedAt: new Date()
        }).returning()
        bookmarks.push(bookmark[0])
      }
    }
  }

  return bookmarks
}

/**
 * Create ratings and reviews
 */
async function createDemoRatings(db: Database, users: any[], content: any[]) {
  const ratings = []

  for (const user of users) {
    const userContent = content.filter(c => c.createdBy !== user.id)
    const selectedContent = userContent.slice(0, Math.floor(Math.random() * 6) + 2) // 2-7 books

    for (const contentItem of selectedContent) {
      const rating = Math.floor(Math.random() * 5) + 1 // 1-5 stars
      const review = Math.random() > 0.3 ? `This is a ${rating}-star review for ${contentItem.title}. Great book!` : null

      const ratingEntry = await db.insert(schema.ratings).values({
        id: `demo-rating-${user.id}-${contentItem.id}`,
        userId: user.id,
        contentId: contentItem.id,
        rating: rating,
        review: review,
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000),
        updatedAt: new Date()
      }).returning()
      ratings.push(ratingEntry[0])
    }
  }

  return ratings
}

/**
 * Clear existing demo data (optional)
 */
async function clearDemoData(db: Database) {
  console.log('Clearing existing demo data...')

  // Delete in correct order to avoid foreign key constraints
  await db.delete(schema.ratings).where(eq(schema.ratings.userId, 'demo-admin-001'))
  await db.delete(schema.ratings).where(eq(schema.ratings.userId, 'demo-user-001'))
  await db.delete(schema.ratings).where(eq(schema.ratings.userId, 'demo-new-001'))

  await db.delete(schema.bookmarks).where(eq(schema.bookmarks.userId, 'demo-admin-001'))
  await db.delete(schema.bookmarks).where(eq(schema.bookmarks.userId, 'demo-user-001'))
  await db.delete(schema.bookmarks).where(eq(schema.bookmarks.userId, 'demo-new-001'))

  await db.delete(schema.highlights).where(eq(schema.highlights.userId, 'demo-admin-001'))
  await db.delete(schema.highlights).where(eq(schema.highlights.userId, 'demo-user-001'))
  await db.delete(schema.highlights).where(eq(schema.highlights.userId, 'demo-new-001'))

  await db.delete(schema.progress).where(eq(schema.progress.userId, 'demo-admin-001'))
  await db.delete(schema.progress).where(eq(schema.progress.userId, 'demo-user-001'))
  await db.delete(schema.progress).where(eq(schema.progress.userId, 'demo-new-001'))

  await db.delete(schema.chapters).where(eq(schema.chapters.contentId, 'demo-content-001'))
  await db.delete(schema.chapters).where(eq(schema.chapters.contentId, 'demo-content-002'))
  await db.delete(schema.chapters).where(eq(schema.chapters.contentId, 'demo-content-003'))
  await db.delete(schema.chapters).where(eq(schema.chapters.contentId, 'demo-content-004'))
  await db.delete(schema.chapters).where(eq(schema.chapters.contentId, 'demo-content-005'))
  await db.delete(schema.chapters).where(eq(schema.chapters.contentId, 'demo-content-006'))
  await db.delete(schema.chapters).where(eq(schema.chapters.contentId, 'demo-content-007'))
  await db.delete(schema.chapters).where(eq(schema.chapters.contentId, 'demo-content-008'))
  await db.delete(schema.chapters).where(eq(schema.chapters.contentId, 'demo-content-009'))

  await db.delete(schema.content).where(eq(schema.content.id, 'demo-content-001'))
  await db.delete(schema.content).where(eq(schema.content.id, 'demo-content-002'))
  await db.delete(schema.content).where(eq(schema.content.id, 'demo-content-003'))
  await db.delete(schema.content).where(eq(schema.content.id, 'demo-content-004'))
  await db.delete(schema.content).where(eq(schema.content.id, 'demo-content-005'))
  await db.delete(schema.content).where(eq(schema.content.id, 'demo-content-006'))
  await db.delete(schema.content).where(eq(schema.content.id, 'demo-content-007'))
  await db.delete(schema.content).where(eq(schema.content.id, 'demo-content-008'))
  await db.delete(schema.content).where(eq(schema.content.id, 'demo-content-009'))

  await db.delete(schema.users).where(eq(schema.users.id, 'demo-admin-001'))
  await db.delete(schema.users).where(eq(schema.users.id, 'demo-user-001'))
  await db.delete(schema.users).where(eq(schema.users.id, 'demo-new-001'))

  console.log('Demo data cleared successfully!')
}

// Export the main function
export { seedDemoData }