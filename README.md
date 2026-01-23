# react-books

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.3.1. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.


book-collection-manager/
├── .github/
│   └── workflows/
│       └── deploy.yml                 # Updated GitHub Actions workflow
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx            # Reusable button component
│   │   │   ├── Input.tsx             # Reusable input component
│   │   │   ├── Modal.tsx             # Modal wrapper component
│   │   │   └── Card.tsx              # Card component for book display
│   │   ├── icons/
│   │   │   └── Icons.tsx             # SVG icon components
│   │   ├── BookCard.tsx              # Individual book card
│   │   ├── BookGrid.tsx              # Grid layout for books
│   │   ├── Header.tsx                # App header with actions
│   │   ├── FilterSort.tsx            # Filter and sort controls
│   │   ├── SearchForm.tsx            # Book search modal
│   │   ├── ManualBookForm.tsx        # Manual entry form
│   │   ├── EditBookForm.tsx          # Edit book form
│   │   ├── SearchResults.tsx         # Search results display
│   │   └── EmptyState.tsx            # Empty state component
│   ├── services/
│   │   ├── bookService.ts            # Book CRUD operations
│   │   ├── storageService.ts         # LocalStorage abstraction
│   │   ├── googleBooksService.ts     # Google Books API client
│   │   └── exportService.ts          # Import/Export functionality
│   ├── hooks/
│   │   ├── useBooks.ts               # Books state management
│   │   ├── useBookSearch.ts          # Search functionality hook
│   │   ├── useLocalStorage.ts        # LocalStorage hook
│   │   └── useFilterSort.ts          # Filter/sort logic hook
│   ├── types/
│   │   ├── Book.ts                   # Book type definitions
│   │   ├── SearchTypes.ts            # Search-related types
│   │   └── index.ts                  # Type exports
│   ├── utils/
│   │   ├── formatters.ts             # Date, text formatters
│   │   └── validators.ts             # Input validation
│   ├── styles/
│   │   └── globals.css               # Global styles and Tailwind
│   ├── App.tsx                       # Main app component
│   ├── main.tsx                      # App entry point
│   └── vite-env.d.ts                 # Vite type definitions
├── public/
│   └── favicon.ico                   # App favicon
├── dist/                             # Build output (gitignored)
├── .gitignore
├── index.html                        # Vite HTML template
├── package.json
├── bunfig.toml                       # Bun configuration
├── tsconfig.json                     # TypeScript config
├── vite.config.ts                    # Vite build config
├── tailwind.config.js                # Tailwind CSS config
├── postcss.config.js                 # PostCSS config
└── README.md                         # Updated documentation