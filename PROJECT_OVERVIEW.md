# Goldfish - AI Journaling Companion

## Overview
Goldfish is a mobile-first introspective daily journaling app that provides personalized AI feedback and guidance as users write. Built with React, TypeScript, and Vite.

## Current Implementation Status

### ✅ Completed (Phase 1 MVP)

#### Design System
- Complete theme with warm color palette (beige, terracotta, sage green)
- Typography system with proper font sizes and weights
- Spacing, border radius, and shadow scales
- Responsive design tokens

#### Core Components

**Layout Components:**
- `Header` - Top navigation with brand and menu
- `TabBar` - Bottom navigation with 4 tabs (Journal, Insights, Goals, Past)
- `MemorySidebar` - Slide-out overlay showing conversation memories

**Journal Components:**
- `ConversationArea` - Scrollable message display with empty state
- `MessageBubble` - User and Goldfish message bubbles with proper styling
- `InputArea` - Multi-line text input with voice/image buttons and action buttons
- `SuggestModal` - Bottom sheet with writing prompts

**Common Components:**
- `MemoryChip` - Small badge showing memory references
- `LoadingDots` - Animated loading indicator

**Summary Components:**
- `SummaryScreen` - Post-entry summary with key phrase, reflection, insight, goals, and mood/topics

#### Screens
- `JournalScreen` - Main journaling interface (fully functional with mock data)
- `InsightsScreen` - Placeholder for insights feature
- `GoalsScreen` - Placeholder for goals tracking
- `PastEntriesScreen` - Placeholder for entry history

#### Services
- `api.ts` - Service layer with placeholder functions for:
  - Message sending (LLM integration)
  - Memory retrieval (mem0 integration)
  - Summary generation
  - Safety checks (Guardrails AI)
  - Prompt suggestions

### 🔄 Current Features

**Working Features:**
- Tab navigation between screens
- Conversation interface with user/Goldfish messages
- Text input with auto-resize
- Mock Goldfish responses (simulated AI)
- Memory sidebar with expandable chips
- Suggest modal with prompt selection
- Finish entry flow to summary screen
- Complete summary screen with all sections
- Date display
- Responsive mobile-first design

### 📋 Next Steps (Phase 2+)

#### Backend Integration
1. **LLM Integration**
   - Implement actual Goldfish response generation
   - Add system prompt with therapeutic approach
   - Implement conversation context management

2. **mem0 Integration**
   - Set up memory storage
   - Implement semantic memory retrieval
   - Add memory management UI

3. **Guardrails AI Integration**
   - Crisis detection
   - Safety boundary enforcement
   - Resource recommendations

4. **Summary Generation**
   - Implement LLM-powered summary creation
   - Goal extraction from conversations
   - Mood and topic detection

#### Additional Features
- Voice input (transcription)
- Image input with OCR
- Past entries browsing and search
- Insights visualization
- Goals tracking and check-ins
- Settings and user preferences
- Data persistence (local + cloud)
- Share functionality

#### Polish
- Animations and transitions
- Error states and retry logic
- Offline support
- Performance optimization
- Accessibility improvements

## Project Structure

```
src/
├── components/
│   ├── common/           # Reusable UI components
│   │   ├── LoadingDots.tsx
│   │   └── MemoryChip.tsx
│   ├── journal/          # Journal-specific components
│   │   ├── ConversationArea.tsx
│   │   ├── InputArea.tsx
│   │   ├── MessageBubble.tsx
│   │   └── SuggestModal.tsx
│   ├── layout/           # App layout components
│   │   ├── Header.tsx
│   │   ├── MemorySidebar.tsx
│   │   └── TabBar.tsx
│   └── summary/          # Summary screen components
│       └── SummaryScreen.tsx
├── screens/              # Main app screens
│   ├── JournalScreen.tsx
│   ├── InsightsScreen.tsx
│   ├── GoalsScreen.tsx
│   └── PastEntriesScreen.tsx
├── services/             # Backend integration
│   └── api.ts
├── styles/               # Design system
│   ├── global.css
│   └── theme.ts
├── types/                # TypeScript definitions
│   └── index.ts
├── App.tsx               # Main app component
└── main.tsx              # Entry point
```

## Technology Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** CSS-in-JS (inline styles with theme)
- **State Management:** React hooks (useState)
- **Future Backend:**
  - LLM API (OpenAI, Anthropic, etc.)
  - mem0 for semantic memory
  - Guardrails AI for safety

## Design Philosophy

### Response Style
- Brief and focused (2-4 sentences)
- One thoughtful question per response
- Validate before probing
- Mirror user's language
- Suggest, don't prescribe

### Therapeutic Approach
- CBT-informed questioning
- Positive affect journaling
- Normalize experiences
- Encourage small steps
- Maintain boundaries (not therapy replacement)

## Running the App

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

Create a `.env` file for backend configuration:

```
VITE_API_BASE_URL=http://localhost:3000/api
VITE_LLM_API_KEY=your_api_key_here
VITE_MEM0_API_KEY=your_mem0_key_here
```

## UI Specifications

Complete UI specifications are available in `dory-ui-spec.md`, including:
- Color palette and typography
- Component dimensions and spacing
- Interaction patterns
- Animation specifications
- Accessibility requirements

## Product Specifications

Complete product and AI specifications are available in `CLAUDE.md`, including:
- Core system prompt
- Response templates
- Conversation flow logic
- Memory integration guidelines
- Guardrails framework

## Contributing

When implementing new features:
1. Follow the design system in `theme.ts`
2. Use TypeScript types from `types/index.ts`
3. Match the warm, supportive tone specified in CLAUDE.md
4. Test on mobile viewport (320px - 428px width)
5. Ensure accessibility (ARIA labels, keyboard navigation)

## License

[Add license information]
