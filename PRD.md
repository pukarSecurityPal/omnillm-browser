# OmniLLM Product Requirements Document

**Version:** 1.0
**Date:** January 2026
**Status:** Implementation-Ready

---

## 1. Executive Summary

OmniLLM is a Chromium-based desktop application that serves as a unified interface for interacting with multiple Large Language Models. Users authenticate once per provider (ChatGPT, Claude, Gemini, Grok, and local models) and compose prompts through a visual canvas-based UI, connecting them to reusable memories, behavioral instructions, and project-specific contexts. Queries can be executed across multiple models simultaneously or sequentially, with responses displayed side-by-side for comparison. The application addresses the fragmented workflow of power users who currently juggle multiple tabs and lose valuable context when switching between LLM providers.

---

## 2. Problem Statement

### Current State
Power users interacting with multiple LLMs face significant friction:

1. **Context Fragmentation**: Users maintain the same background information, preferences, and instructions across ChatGPT, Claude, Gemini, and other platforms—manually copying and pasting context for each new conversation.

2. **Tab Overload**: Switching between 4-5 LLM tabs leads to cognitive overhead and lost productivity. Authentication sessions expire unpredictably, interrupting workflows.

3. **No Comparative Analysis**: Evaluating model outputs requires manually sending the same prompt to multiple interfaces and mentally tracking differences. There's no structured way to compare responses.

4. **Ephemeral Context**: Unlike human conversations, LLM sessions don't persist user identity, preferences, or project context across conversations or platforms.

5. **Copy-Paste Tax**: Users spend significant time copying relevant context from documents, previous conversations, and notes into each new prompt.

### Impact
- AI researchers lose hours per week on redundant context-setting
- Product managers can't efficiently evaluate which model suits their use case
- Power users underutilize LLMs due to setup friction
- Valuable prompt compositions and context blocks are lost between sessions

---

## 3. Solution Overview

OmniLLM provides:

| Capability | Description |
|------------|-------------|
| **Unified Authentication** | Single app with persistent, isolated sessions for each LLM provider |
| **Visual Prompt Composition** | Canvas-based UI where users drag memories, instructions, and contexts onto prompts via visual connections |
| **Persistent Memory** | Store facts, preferences, and biographical information that can be attached to any prompt |
| **Behavioral Instructions** | Define how LLMs should respond (tone, format, constraints) with global, project, or prompt-level scope |
| **Project Organization** | Separate work contexts for different clients, topics, or use cases |
| **Multi-Model Execution** | Send prompts to multiple models in parallel or sequence; compare responses side-by-side |
| **Token Budget Awareness** | Real-time token counting with visual warnings before exceeding model limits |

### Tagline
> "One browser. All models. Visual prompt orchestration."

---

## 4. Target Users & Personas

### Primary Users

#### Persona 1: The AI Power User
- **Name:** Sarah, Product Manager at a Series B startup
- **Behavior:** Uses ChatGPT for brainstorming, Claude for writing, Gemini for research daily
- **Pain Point:** Spends 15+ minutes per day re-establishing context across platforms
- **Goal:** Maintain consistent identity and project context across all models
- **Success Metric:** Time to first useful response drops from 3 minutes to 30 seconds

#### Persona 2: The AI Researcher
- **Name:** Marcus, ML Engineer at a research lab
- **Behavior:** Systematically compares model outputs for benchmarking and capability assessment
- **Pain Point:** No structured way to send identical prompts and compare responses
- **Goal:** Side-by-side model comparison with consistent prompts and measurable metrics
- **Success Metric:** Can compare 4 models' responses in single workflow vs. 4 separate tabs

#### Persona 3: The Founder/Builder
- **Name:** Priya, Solo founder building AI-powered products
- **Behavior:** Evaluates multiple LLMs to choose the right one for her product
- **Pain Point:** Difficult to make informed decisions about which model to integrate
- **Goal:** Quickly test prompts across models to evaluate quality, speed, and cost
- **Success Metric:** Model selection decision time reduced from weeks to days

#### Persona 4: The Developer
- **Name:** Alex, Senior Developer building AI features
- **Behavior:** Tests prompts with various contexts before implementing in production
- **Pain Point:** Development environment doesn't match the exploratory prompt design phase
- **Goal:** Reusable prompt templates with injectable contexts for rapid iteration
- **Success Metric:** Prompt iteration cycles reduced by 60%

### Secondary Users

#### Content Creator
- Uses AI for writing assistance across blog posts, social media, and marketing copy
- Values consistent voice and style instructions across platforms

#### Consultant
- Maintains separate contexts for different client projects
- Needs to quickly switch between project contexts without data leakage

---

## 5. Feature Specifications

### F001: Multi-Provider Authentication

**Priority:** P0 (Critical)

#### Description
Users authenticate with multiple LLM providers through their native web login flows. Each provider's session is isolated and persistent across app restarts.

#### Supported Providers

| Provider | URL | Auth Method |
|----------|-----|-------------|
| ChatGPT (OpenAI) | https://chat.openai.com | Browser session (cookies) |
| Claude (Anthropic) | https://claude.ai | Browser session (cookies) |
| Gemini (Google) | https://gemini.google.com | Browser session (Google OAuth) |
| Grok (xAI) | https://grok.x.ai | Browser session (X/Twitter OAuth) |
| Local Models (Ollama/LM Studio) | http://localhost:11434 (configurable) | None or API key |

#### User Flow

```mermaid
flowchart TD
    A[User opens Settings > Providers] --> B[User clicks 'Connect' on provider]
    B --> C[Embedded BrowserView opens provider login page]
    C --> D[User completes authentication in familiar UI]
    D --> E{Auth Successful?}
    E -->|Yes| F[Session cookies stored in isolated partition]
    E -->|No| G[Show error message]
    G --> C
    F --> H[Provider status updates to 'Connected']
    H --> I[Green indicator displayed]
```

#### UI Specification

**Provider Card (Disconnected State):**
- Provider logo (64x64px)
- Provider name
- Status: "Not Connected" (gray text)
- "Connect" button (primary action)

**Provider Card (Connected State):**
- Provider logo with green checkmark overlay
- Provider name
- Status: "Connected" (green text)
- "Disconnect" button (secondary action)
- Last authenticated timestamp

#### Acceptance Criteria

1. Each provider's session MUST persist across app restarts without re-authentication
2. Sessions MUST be isolated—logging out of one provider does NOT affect others
3. A clear visual indicator (green/red/gray) MUST show auth status per provider
4. Expired sessions MUST trigger a graceful re-auth prompt with provider-specific messaging
5. 2FA flows (TOTP, SMS, hardware keys) MUST work within the embedded browser
6. Session cookies MUST be stored in encrypted partition using OS keychain
7. Users MUST be able to disconnect (clear session) for any provider independently
8. API key authentication MUST be available as alternative to browser sessions
9. Custom endpoint URLs MUST be configurable for local model providers

---

### F002: Memory Management

**Priority:** P0 (Critical)

#### Description
Users can create, edit, organize, and delete persistent memories that can be attached to prompts. Memories represent facts about the user that should persist across all conversations and providers.

#### UI Location
Left sidebar panel, expandable section titled "Memories"

#### Capabilities

| Operation | Methods |
|-----------|---------|
| **Create** | Quick-add via `Cmd/Ctrl + M`, create from highlighted response text, import from file (JSON, CSV, plain text) |
| **Organize** | Drag-and-drop reordering, category assignment, tag-based filtering, full-text search |
| **Edit** | Inline editing with auto-save (500ms debounce), Markdown support, real-time token count |
| **Delete** | Single delete with confirmation, bulk delete via multi-select, soft delete with 30-day recovery |

#### Memory Categories
- Personal
- Professional
- Preferences
- Facts
- Other

#### UI Specification

**Memory Card (Collapsed):**
```
┌─────────────────────────────────────┐
│ 🟣 My Role                    [125 tokens]
│ CEO of SecurityPal, a B2B SaaS...  │
│ [professional] [work] [identity]   │
└─────────────────────────────────────┘
```

**Memory Card (Expanded):**
```
┌─────────────────────────────────────┐
│ 🟣 My Role                    [Edit][Delete]
├─────────────────────────────────────┤
│ I am the CEO of SecurityPal, a     │
│ B2B SaaS company focused on        │
│ security compliance automation.     │
│ We have 50 employees and serve     │
│ mid-market companies...            │
├─────────────────────────────────────┤
│ Category: [Professional ▼]         │
│ Tags: [work] [identity] [+ Add]    │
│ Tokens: 125 | Created: Jan 2, 2026 │
└─────────────────────────────────────┘
```

#### Acceptance Criteria

1. Memories MUST persist across app restarts in encrypted local storage
2. Token count MUST update in real-time during editing (within 100ms of keystroke)
3. Search MUST return results in <100ms for up to 1000 memories
4. Users MUST be able to export all memories to JSON with one click
5. Duplicate detection MUST warn users of similar existing memories (>80% cosine similarity on title)
6. Memories MUST support Markdown formatting in content
7. Maximum memory content length MUST be 10,000 characters
8. Maximum of 10 tags per memory MUST be enforced
9. Deleted memories MUST be recoverable for 30 days
10. Bulk operations (delete, export, tag) MUST support multi-select

---

### F003: Instructions Management

**Priority:** P0 (Critical)

#### Description
Users can define behavioral instructions that modify how LLMs respond. Instructions can be scoped globally, to a project, or to a specific prompt.

#### UI Location
Left sidebar panel, below Memories section, titled "Instructions"

#### Instruction Scopes

| Scope | Icon | Description | Example |
|-------|------|-------------|---------|
| Global | 🌐 | Applied to all prompts unless explicitly excluded | "Always respond in bullet points" |
| Project | 📁 | Applied to all prompts within a specific project | "Use formal tone for client communications" |
| Prompt | 📌 | One-time instruction for a single prompt | "Respond as if you're a skeptical investor" |

#### Priority System
- Instructions have priority values from 1-10 (higher = injected first)
- When multiple instructions are connected, they are concatenated in priority order (descending)
- Conflicting instructions: higher-priority instruction takes precedence
- UI displays warning when potential conflicts are detected

#### UI Specification

**Instruction Card:**
```
┌─────────────────────────────────────┐
│ 🟢 Concise Responses       [🌐] [P:5]
│ Keep responses under 500 words...  │
│ [Toggle: ON/OFF]                   │
└─────────────────────────────────────┘
```

#### Acceptance Criteria

1. Instructions with priority 10 MUST always appear first in assembled prompt
2. Visual indicator MUST show instruction scope (globe, folder, or pin icon)
3. User MUST be able to preview fully assembled prompt before sending
4. Instructions MUST be toggleable on/off without deletion
5. Maximum instruction content length MUST be 5,000 characters
6. Conflict detection MUST warn when two connected instructions contradict each other
7. Instructions MUST support all three scopes with visual differentiation
8. Default priority for new instructions MUST be 5

---

### F004: Context Management

**Priority:** P0 (Critical)

#### Description
Users can create rich context blocks containing background information for specific projects or tasks. Contexts can be manually written or imported from various sources.

#### UI Location
Left sidebar panel, below Instructions section, titled "Contexts"

#### Import Sources

| Source | Description | Processing |
|--------|-------------|------------|
| Manual Entry | User types or pastes content directly | None |
| File Upload | Upload document files | Extract text, preserve structure |
| URL Import | Fetch content from web page | Readability algorithm for article extraction |
| Clipboard | One-click import from system clipboard | Auto-detect format |

#### Supported File Formats
- `.txt` - Plain text (direct import)
- `.md` - Markdown (preserve formatting)
- `.pdf` - PDF documents (OCR if needed)
- `.docx` - Word documents (extract text and structure)
- `.json` - JSON files (pretty-print or extract specific fields)

#### Organization
- Contexts belong to Projects (required association)
- Cross-project discovery via tags
- Version history maintained for manual edits

#### UI Specification

**Context Card:**
```
┌─────────────────────────────────────┐
│ 🟠 Q3 Strategy Doc          [3,450 tokens]
│ 📄 file_upload                      │
│ Our Q3 priorities focus on...      │
│ [Expand] [Edit] [Delete]           │
└─────────────────────────────────────┘
```

#### Acceptance Criteria

1. PDF import MUST extract text with >95% accuracy for standard documents
2. URL import MUST handle paywalled content gracefully with clear warning message
3. Large contexts (>50k tokens) MUST show warning and suggest chunking strategies
4. Context preview MUST show first 500 characters with expand option
5. Maximum context content length MUST be 50,000 characters
6. Contexts MUST be associated with exactly one project
7. File upload MUST support drag-and-drop
8. Version history MUST maintain last 10 versions of manually edited contexts
9. URL import MUST strip ads, navigation, and other non-content elements
10. Import progress MUST be displayed for files >1MB

---

### F005: Visual Canvas Prompt Composition

**Priority:** P0 (Critical)

#### Description
The core differentiating feature. Users compose prompts by visually connecting a central prompt node to memory, instruction, and context nodes on an infinite canvas. Connections (edges) determine what gets injected into the final prompt.

#### UI Location
Main content area (center of app), occupying ~70% of screen width

#### Canvas Elements

##### Prompt Node
- **Appearance:** Rounded rectangle, blue background (#3B82F6), white text
- **Behavior:**
  - Auto-expands as user types
  - Supports multi-line input with Markdown
  - Token count displayed in bottom-right corner
  - Connection handles on all four edges
- **Dimensions:** Min 200px width, auto-height based on content

##### Memory Node
- **Appearance:** Rounded rectangle, purple background (#8B5CF6)
- **Content:** Title + truncated content (first 100 chars)
- **Behavior:** Drag from sidebar to canvas, click to expand
- **Token count:** Displayed in top-right badge

##### Instruction Node
- **Appearance:** Rounded rectangle, green background (#10B981)
- **Content:** Title + scope badge (🌐/📁/📌)
- **Behavior:** Same as memory node

##### Context Node
- **Appearance:** Rounded rectangle, orange background (#F59E0B)
- **Content:** Title + source type badge (📝/📄/🔗/📋)
- **Behavior:** Same as memory node

##### Connection Edge
- **Appearance:** Curved line with arrow, color matches source node
- **Label:** Injection order number (e.g., "1", "2", "3")
- **Behavior:**
  - Drag from source node handle to prompt node
  - Click edge to see injection preview
  - Right-click for context menu (set order, change format, delete)

#### Canvas Interactions

| Action | Input |
|--------|-------|
| Pan | Click and drag on empty canvas |
| Zoom | Scroll wheel or pinch gesture (0.25x - 4x range) |
| Select Multiple | Shift+click or drag selection box |
| Delete | Select + Backspace/Delete key |
| Undo | Cmd/Ctrl + Z |
| Redo | Cmd/Ctrl + Shift + Z |
| Save Layout | Cmd/Ctrl + S |

#### Prompt Assembly Logic

```mermaid
flowchart TD
    A[User clicks Execute] --> B[Collect all connected nodes]
    B --> C[Sort by injection_order ascending]
    C --> D[For each node: format content]
    D --> E{Format Type?}
    E -->|raw| F[Insert as-is]
    E -->|xml_wrapped| G[Wrap in XML tags]
    E -->|markdown_section| H[Format as Markdown section]
    F --> I[Concatenate all formatted content]
    G --> I
    H --> I
    I --> J[Append user prompt]
    J --> K{Total tokens < limit?}
    K -->|Yes| L[Send to selected models]
    K -->|No| M[Show warning modal]
```

#### Injection Formats

**Raw:**
```
[content inserted as-is]
```

**XML Wrapped (Default):**
```xml
<memory title="My Role">
I am the CEO of SecurityPal...
</memory>
```

**Markdown Section:**
```markdown
## My Role
I am the CEO of SecurityPal...
```

#### Token Budget Visualization

| Usage | Color | Action |
|-------|-------|--------|
| 0-50% | Green (#10B981) | None |
| 50-80% | Yellow (#F59E0B) | Subtle warning |
| 80-100% | Red (#EF4444) | Strong warning |
| >100% | Red + Modal | Block execution, suggest truncation |

**Token Budget Bar:**
```
┌────────────────────────────────────────────────┐
│ ████████████████░░░░░░░░░░░░░░░░░ 45,000/128,000 tokens
└────────────────────────────────────────────────┘
```

#### Acceptance Criteria

1. Canvas MUST support 100+ nodes without performance degradation (<16ms frame time)
2. Prompt assembly MUST complete in <50ms for typical compositions (10-20 nodes)
3. Undo/redo stack MUST maintain 50 actions
4. Saved layouts MUST restore exactly as saved (node positions, connections, zoom level)
5. Canvas state MUST persist if app crashes mid-composition
6. Drag-and-drop from sidebar MUST be intuitive (no tutorial needed for basic use)
7. Connection edges MUST snap to nearest handle when dragging
8. Multi-select MUST support bulk operations (delete, move, disconnect)
9. Zoom MUST maintain focus on cursor position
10. Canvas MUST support touch/trackpad gestures on compatible devices
11. Real-time token count MUST update within 100ms of any change
12. Injection order MUST be visually clear via numbered labels on edges

---

### F006: Multi-Model Execution

**Priority:** P0 (Critical)

#### Description
Users can send the assembled prompt to one or more LLM providers simultaneously or sequentially. Responses are displayed for easy comparison.

#### Execution Modes

| Mode | Description | Use Case |
|------|-------------|----------|
| **Parallel** | Send to all selected models at once | Quick comparison of model outputs |
| **Sequential** | Send to models one at a time in specified order | Iterative refinement (Model A output feeds Model B) |
| **Single** | Send to one model only | Standard single-model interaction |

#### Model Selection UI

**Location:** Bottom toolbar of canvas

```
┌──────────────────────────────────────────────────────────────┐
│ [ChatGPT ✓] [Claude ✓] [Gemini ○] [Grok ○] [Local ○]        │
│                                           [▶ Execute Parallel]
└──────────────────────────────────────────────────────────────┘
```

- Click icon to toggle selection
- Drag to reorder (affects sequential execution order)
- Grayed out if provider not authenticated
- Tooltip shows model name and context window size

#### Response Display

**Layout Modes:**

| Mode | Description |
|------|-------------|
| **Tabbed** (Default) | One tab per model, click to switch |
| **Side-by-Side** | 2-3 models visible simultaneously |
| **Diff View** | Semantic diff between two selected responses |

**Response Panel Contents:**
- Model name and icon
- Response content with Markdown rendering
- Token count (prompt tokens + completion tokens)
- Latency metrics (time to first token, total time)
- Action buttons: Copy, Save to Context, Regenerate, Continue

#### Response Panel UI

```
┌─────────────────────────────────────────────────────────────┐
│ [🤖 ChatGPT] [🟣 Claude] [🔷 Gemini]                        │
├─────────────────────────────────────────────────────────────┤
│ Claude 3.5 Sonnet                                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Based on your role as CEO of SecurityPal...                 │
│                                                             │
│ 1. **Strategic Priority**: Focus on enterprise deals...    │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ Tokens: 1,245 (prompt) + 856 (completion) = 2,101           │
│ Latency: 1.2s TTFT | 8.4s total                             │
│ [Copy] [Save to Context] [Regenerate] [Continue]            │
└─────────────────────────────────────────────────────────────┘
```

#### Error States & Handling

| Error Type | Trigger | UI Display | User Actions |
|------------|---------|------------|--------------|
| **Network Timeout** | No response after 60 seconds | "Request timed out. The model may be overloaded." | [Retry] [Cancel] |
| **Rate Limited** | Provider returns 429 status | "Rate limit reached. Try again in {X} seconds." + countdown timer | [Queue] [Cancel] [Try Different Model] |
| **Auth Expired** | Provider returns 401/403 | "Session expired for {Provider}. Please re-authenticate." | [Re-authenticate] [Remove from Queue] |
| **Provider Error** | 5xx error from provider | "Service temporarily unavailable." | [Retry] [Cancel] |
| **Parse Error** | Response doesn't match expected format | "Unexpected response format." + [Show Raw] toggle | [Retry] [Report Bug] [Show Raw Response] |
| **Offline** | No network connectivity | "You're offline. Check your connection." | [Retry When Online] |
| **Content Filtered** | Provider refuses to respond | "The model declined to respond to this prompt." | [Modify Prompt] [Try Different Model] |

**Error Panel UI:**
```
┌─────────────────────────────────────────────────────────────┐
│ ⚠️ Claude - Error                                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ⏱️ Request timed out                                       │
│                                                             │
│  The model took longer than 60 seconds to respond.         │
│  This usually happens when the service is overloaded.      │
│                                                             │
│  [🔄 Retry]  [❌ Cancel]  [📋 Copy Error Details]           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Rate Limit Queue UI:**
```
┌─────────────────────────────────────────────────────────────┐
│ 🕐 Rate Limited - Queued                                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ChatGPT rate limit reached.                                │
│  Your request is queued and will retry automatically.      │
│                                                             │
│  Retry in: 00:42                                            │
│  Queue position: 1 of 1                                     │
│                                                             │
│  [Skip Queue - Try Now] [Cancel] [Use Different Model]     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Offline Behavior

When the app detects no network connectivity:

| Feature | Offline Behavior |
|---------|------------------|
| **Canvas Editing** | Fully functional - all local operations work |
| **Memory/Instruction/Context CRUD** | Fully functional - saved to local SQLite |
| **Prompt Execution** | Blocked - shows offline indicator with "Retry When Online" |
| **Provider Auth Status** | Cached status shown with "Offline" badge |
| **Subscription Validation** | Uses cached status (24-hour TTL) |
| **Settings Changes** | Fully functional |
| **Data Export** | Fully functional |

**Offline Indicator:**
- Persistent banner at top: "You're offline. Local features available."
- Execute button disabled with tooltip: "Connect to internet to send prompts"
- Provider icons show gray "offline" overlay

**Reconnection Behavior:**
1. App detects network restoration
2. Validates all provider sessions in background
3. Updates subscription status
4. Removes offline banner
5. If queued requests exist, prompts: "You're back online. Resume queued requests?"

#### Acceptance Criteria

1. Parallel execution MUST start all requests within 100ms of each other
2. Streaming responses MUST update UI in real-time (chunk-by-chunk rendering)
3. Failed requests MUST show clear error message with retry option
4. Side-by-side view MUST sync scroll position across panels
5. User MUST be able to save any response as a new Context item
6. Copy button MUST copy response as Markdown to system clipboard
7. Regenerate MUST re-send exact same assembled prompt to that model
8. Continue MUST append new message to existing conversation
9. Sequential mode MUST wait for complete response before sending to next model
10. Sequential mode MUST support "auto-feed" option (previous response as context)
11. Diff view MUST highlight semantic differences (not just character-level)
12. Response panel MUST maintain scroll position when switching tabs
13. Network timeout MUST trigger after 60 seconds with clear message
14. Rate limit errors MUST show countdown timer and auto-retry option
15. Offline state MUST be detected within 5 seconds of connectivity loss
16. Queued requests MUST persist across app restarts
17. Error details MUST be copyable for bug reports

---

### F007: Project Management

**Priority:** P1 (High)

#### Description
Users can organize their work into Projects. Each Project has its own contexts, default models, and saved canvas layouts.

#### UI Location
Top-left project selector dropdown

#### Project Features
- Create, rename, delete projects
- Assign color and icon for visual distinction
- Set default models (pre-selected when entering project)
- Project-specific instruction sets
- Quick switch via `Cmd/Ctrl + P`

#### Special Projects

| Project | Description |
|---------|-------------|
| **Personal (Default)** | Catch-all project, cannot be deleted |
| **Quick Prompts** | For one-off queries without project context |

#### Project Selector UI

```
┌─────────────────────────────┐
│ 🔵 SecurityPal Q4 ▼        │
├─────────────────────────────┤
│ ★ Personal (Default)        │
│ ⚡ Quick Prompts            │
│ ─────────────────────────── │
│ 🔵 SecurityPal Q4           │
│ 🟢 Product Roadmap          │
│ 🟠 Content Calendar         │
│ ─────────────────────────── │
│ + Create New Project        │
└─────────────────────────────┘
```

#### Acceptance Criteria

1. Switching projects MUST load associated contexts in <200ms
2. Project deletion MUST require confirmation and move contexts to trash
3. Projects MUST sync across devices when cloud sync is enabled (v2)
4. Each project MUST have unique color and optional emoji icon
5. Project name MUST be limited to 50 characters
6. Users MUST be able to set default models per project
7. Project-scoped instructions MUST only appear when project is active
8. Keyboard shortcut `Cmd/Ctrl + P` MUST open project switcher

---

### F008: Conversation History & Continuity

**Priority:** P1 (High)

#### Description
Track conversation history per model and allow users to continue previous conversations or start fresh.

#### History Structure
- Conversations grouped by Project
- Each conversation tied to specific model(s)
- Stores: prompt, assembled context, response, timestamp

#### Continuity Options

| Option | Behavior |
|--------|----------|
| **Continue** | Append to existing conversation, previous messages sent as history |
| **New Thread** | Start fresh, only current canvas composition sent |
| **Fork** | Branch from specific point, copy history up to selected message |

#### History Panel UI

```
┌─────────────────────────────────────────────────────────────┐
│ Conversation History                          [Search 🔍]   │
├─────────────────────────────────────────────────────────────┤
│ Today                                                       │
│ ├── 14:32 - Claude - "Help me draft Q4 strategy..."        │
│ ├── 11:15 - ChatGPT + Claude - "Compare approaches..."     │
│ │                                                           │
│ Yesterday                                                   │
│ ├── 16:45 - Gemini - "Research competitor pricing..."      │
│ └── 09:30 - Claude - "Review this contract..."             │
└─────────────────────────────────────────────────────────────┘
```

#### Acceptance Criteria

1. History MUST be searchable by content and date range
2. Export conversation to Markdown or JSON MUST be available
3. History pagination MUST handle conversations with 100+ turns
4. Fork MUST create independent conversation branch
5. Continue MUST preserve full context window (up to model limit)
6. Each conversation MUST show which models were used
7. History MUST persist across app restarts
8. Delete conversation MUST require confirmation

---

### F009: Keyboard-First Power User Experience

**Priority:** P1 (High)

#### Description
Comprehensive keyboard shortcuts for all major actions to enable power users to work without touching the mouse.

#### Global Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + N` | New prompt (clear canvas) |
| `Cmd/Ctrl + Enter` | Execute prompt |
| `Cmd/Ctrl + M` | Quick-add memory |
| `Cmd/Ctrl + I` | Quick-add instruction |
| `Cmd/Ctrl + P` | Switch project |
| `Cmd/Ctrl + K` | Command palette |
| `Cmd/Ctrl + 1-9` | Switch to model 1-9 |
| `Cmd/Ctrl + Shift + Enter` | Execute on all selected models |
| `Cmd/Ctrl + ,` | Open settings |

#### Canvas Shortcuts

| Shortcut | Action |
|----------|--------|
| `Tab` | Cycle focus between nodes |
| `Space` | Toggle node connection to prompt |
| `Delete/Backspace` | Remove selected node from canvas |
| `Cmd/Ctrl + D` | Duplicate selected node |
| `Cmd/Ctrl + A` | Select all nodes |
| `Escape` | Deselect all / cancel operation |

#### Command Palette

**Trigger:** `Cmd/Ctrl + K`

```
┌─────────────────────────────────────────────────────────────┐
│ 🔍 Type a command or search...                              │
├─────────────────────────────────────────────────────────────┤
│ Recent                                                      │
│   Execute Prompt                               Cmd + Enter  │
│   Add Memory                                   Cmd + M      │
│ ────────────────────────────────────────────────────────── │
│ Commands                                                    │
│   New Prompt                                   Cmd + N      │
│   Save Canvas Layout                           Cmd + S      │
│   Export Memories                                           │
│   Switch to Dark Mode                                       │
└─────────────────────────────────────────────────────────────┘
```

#### Acceptance Criteria

1. All P0 features MUST be accessible via keyboard
2. Command palette search MUST return results in <50ms
3. Shortcuts MUST be customizable in settings
4. Shortcut conflicts MUST be detected and warned
5. Command palette MUST support fuzzy search
6. Recent actions MUST appear at top of command palette
7. Each command MUST show its keyboard shortcut (if assigned)
8. Vim-style navigation MUST be available as optional setting

---

### F010: Settings & Preferences

**Priority:** P1 (High)

#### Description
Centralized configuration for app behavior and appearance.

#### Settings Categories

##### General
| Setting | Options | Default |
|---------|---------|---------|
| Theme | Light, Dark, System | System |
| Default execution mode | Parallel, Sequential, Single | Single |
| Default injection format | Raw, XML Wrapped, Markdown | XML Wrapped |
| Auto-save interval | 10s, 30s, 60s, 5min | 30s |

##### Providers
| Setting | Description |
|---------|-------------|
| Authentication status | Per-provider connection status |
| Default model | Which model to use per provider |
| API key | For API-based access (alternative to browser) |
| Custom endpoint URL | For local models |

##### Canvas
| Setting | Options | Default |
|---------|---------|---------|
| Default zoom level | 50%-200% | 100% |
| Snap to grid | On/Off | Off |
| Animation speed | None, Fast, Normal, Slow | Normal |
| Node size | Compact, Normal, Large | Normal |

##### Privacy
| Setting | Description |
|---------|-------------|
| Local-only mode | Disable all network except LLM calls |
| Clear all local data | Wipe database and reset app |
| Export all data | Download complete data archive |

##### Advanced
| Setting | Options | Default |
|---------|---------|---------|
| Token counting model | cl100k_base, p50k_base | cl100k_base |
| Request timeout | 30s, 60s, 120s, 300s | 120s |
| Max retry attempts | 0, 1, 2, 3 | 2 |

#### Acceptance Criteria

1. Settings changes MUST apply immediately without restart
2. Settings MUST be exportable/importable as JSON
3. Reset to defaults option MUST be available per category
4. Settings MUST persist across app updates
5. Invalid setting values MUST show validation error
6. Settings panel MUST be searchable
7. Each setting MUST have tooltip with description
8. Dangerous settings (clear data) MUST require confirmation

---

### F011: Subscription & Billing

**Priority:** P0 (Critical for Launch)

#### Description
Free 7-day trial followed by subscription. Stripe integration for payment processing with support for cards, Apple Pay, and Google Pay.

#### Pricing

| Plan | Price | Notes |
|------|-------|-------|
| Trial | Free | 7 days, full feature access |
| Monthly | $19/month | Billed monthly |
| Annual | $190/year | 2 months free (~$15.83/month) |
| Grace Period | N/A | 3 days after trial before hard paywall |

#### Trial Flow

```mermaid
flowchart TD
    A[User downloads app] --> B[Launch - Trial begins]
    B --> C[Full access - Days 1-4]
    C --> D[Day 5: Subtle banner appears]
    D --> E[Day 7: Trial ends - Modal prompts subscription]
    E --> F{User subscribes?}
    F -->|Yes| G[Full access continues]
    F -->|No| H[Grace period - Days 8-10]
    H --> I[Day 10: Soft paywall activated]
    I --> J[Can view but cannot execute prompts]
    J --> K[Data export always available]
```

#### Subscription Flow

```mermaid
flowchart TD
    A[User clicks Subscribe] --> B[Stripe Checkout opens]
    B --> C[User selects plan]
    C --> D[User enters payment info]
    D --> E{Payment successful?}
    E -->|Yes| F[Stripe webhook fires]
    E -->|No| G[Show error, retry option]
    G --> B
    F --> H[App validates subscription via API]
    H --> I[Full access restored]
    I --> J[PRO badge displayed in UI]
```

#### UI Elements

**Trial Banner (Days 5-7):**
```
┌─────────────────────────────────────────────────────────────┐
│ ℹ️ Your free trial ends in 2 days. Subscribe to keep access │
│                                              [Subscribe Now]│
└─────────────────────────────────────────────────────────────┘
```

**Trial Banner (Grace Period):**
```
┌─────────────────────────────────────────────────────────────┐
│ ⚠️ Trial expired. Subscribe now to continue using OmniLLM  │
│                                              [Subscribe Now]│
└─────────────────────────────────────────────────────────────┘
```

**Paywall Modal:**
```
┌─────────────────────────────────────────────────────────────┐
│                    Subscribe to OmniLLM                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   During your trial, you sent 47 prompts across 3 models.  │
│   Keep the productivity gains with a subscription.         │
│                                                             │
│   ┌─────────────────┐  ┌─────────────────┐                 │
│   │    Monthly      │  │     Annual      │                 │
│   │   $19/month     │  │   $190/year     │                 │
│   │                 │  │  Save $38/year  │                 │
│   │  [Subscribe]    │  │  [Subscribe]    │                 │
│   └─────────────────┘  └─────────────────┘                 │
│                                                             │
│   Not ready? [Export your data]                            │
└─────────────────────────────────────────────────────────────┘
```

**Subscription Badge:**
- Location: Bottom-left corner, near user avatar area
- States:
  - "PRO" (green badge) - Active subscription
  - "TRIAL: X days" (gray badge) - During trial

#### Technical Implementation

| Component | Implementation |
|-----------|----------------|
| Payment Processor | Stripe |
| Integration Method | Stripe Checkout + Customer Portal |
| Subscription Validation | On app launch via Stripe API |
| Cache Strategy | 24-hour TTL on subscription status |
| Real-time Updates | Stripe webhooks |

#### Acceptance Criteria

1. Trial countdown MUST be accurate to the day
2. Payment MUST complete in <30 seconds end-to-end
3. Subscription status MUST sync within 5 seconds of payment
4. Canceled users MUST retain access until period end
5. Data export MUST work regardless of subscription status
6. No dark patterns—clear pricing, easy cancellation
7. Stripe Customer Portal MUST be accessible for subscription management
8. Annual plan MUST show savings compared to monthly
9. Failed payment MUST show clear error with retry option
10. Subscription receipt MUST be sent via email
11. Multiple payment methods MUST be supported (Card, Apple Pay, Google Pay)
12. Currency MUST be auto-detected based on user location

---

## 6. Technical Architecture

### High-Level Architecture

```mermaid
flowchart TB
    subgraph Desktop["OmniLLM Desktop App (Electron)"]
        subgraph UI["UI Layer (React)"]
            Canvas["Canvas Engine<br/>(xyflow)"]
            Sidebar["Sidebar<br/>(Memories, Instructions, Contexts)"]
            ResponsePanel["Response Panel"]
            Settings["Settings Panel"]
        end

        subgraph Core["Core Layer"]
            PromptEngine["Prompt Assembly Engine"]
            TokenCounter["Token Counter"]
            StateManager["State Manager<br/>(Zustand)"]
        end

        subgraph Browser["Browser Layer"]
            BV1["BrowserView<br/>ChatGPT"]
            BV2["BrowserView<br/>Claude"]
            BV3["BrowserView<br/>Gemini"]
            BV4["BrowserView<br/>Grok"]
            BV5["BrowserView<br/>Local"]
        end

        subgraph Data["Data Layer"]
            SQLite["SQLite<br/>(better-sqlite3)"]
            Keychain["OS Keychain<br/>(keytar)"]
        end
    end

    subgraph External["External Services"]
        Stripe["Stripe API"]
        LLMProviders["LLM Providers"]
    end

    Canvas --> PromptEngine
    PromptEngine --> TokenCounter
    StateManager --> SQLite
    Browser --> LLMProviders
    Settings --> Stripe
    Core --> Keychain
```

### Component Architecture

```mermaid
flowchart LR
    subgraph Electron["Electron Main Process"]
        Main["Main Process"]
        IPC["IPC Bridge"]
        SessionManager["Session Manager"]
        FileSystem["File System Access"]
    end

    subgraph Renderer["Electron Renderer Process"]
        React["React App"]
        xyflow["xyflow Canvas"]
        Zustand["Zustand Store"]
    end

    subgraph BrowserViews["Isolated BrowserViews"]
        OpenAI["OpenAI Session"]
        Anthropic["Anthropic Session"]
        Google["Google Session"]
        XAI["xAI Session"]
    end

    Main <--> IPC
    IPC <--> React
    SessionManager --> BrowserViews
    React --> xyflow
    React --> Zustand
```

### Browser Engine Details

Each LLM provider runs in an isolated Electron BrowserView with:

| Feature | Implementation |
|---------|----------------|
| Session Isolation | Separate Electron partition per provider |
| Cookie Storage | Persistent cookies in encrypted partition |
| Content Scripts | Injected scripts for prompt submission |
| DOM Observation | MutationObserver for response detection |
| Process Isolation | Separate process per BrowserView |

### Canvas Engine

| Library | Purpose |
|---------|---------|
| xyflow (react-flow) | Node and edge rendering, pan/zoom, connections |
| Zustand | Canvas state management |
| framer-motion | Animations and transitions |

### Data Layer

| Component | Technology | Purpose |
|-----------|------------|---------|
| Local Database | SQLite (better-sqlite3) | Store memories, instructions, contexts, history |
| Encryption | AES-256 | Encrypt database at rest |
| Credential Storage | OS Keychain (keytar) | Store session tokens securely |
| Key Derivation | User-derived key from password | Encryption key for database |

### IPC API Contracts

The Electron Main Process and Renderer Process communicate via IPC (Inter-Process Communication). Below are the primary API contracts.

#### Provider Management

| Channel | Direction | Payload | Response | Description |
|---------|-----------|---------|----------|-------------|
| `provider:connect` | Renderer → Main | `{ providerId: string }` | `{ success: boolean, error?: string }` | Initiate provider authentication |
| `provider:disconnect` | Renderer → Main | `{ providerId: string }` | `{ success: boolean }` | Clear provider session |
| `provider:status` | Renderer → Main | `{ providerId: string }` | `{ status: 'authenticated' \| 'expired' \| 'not_configured' }` | Check auth status |
| `provider:status-changed` | Main → Renderer | `{ providerId: string, status: string }` | N/A | Auth status change notification |

#### Prompt Execution

| Channel | Direction | Payload | Response | Description |
|---------|-----------|---------|----------|-------------|
| `prompt:execute` | Renderer → Main | `{ providers: string[], prompt: string, mode: 'parallel' \| 'sequential' }` | `{ executionId: string }` | Start prompt execution |
| `prompt:cancel` | Renderer → Main | `{ executionId: string }` | `{ success: boolean }` | Cancel in-progress execution |
| `prompt:chunk` | Main → Renderer | `{ executionId: string, providerId: string, chunk: string, done: boolean }` | N/A | Streaming response chunk |
| `prompt:error` | Main → Renderer | `{ executionId: string, providerId: string, error: ErrorPayload }` | N/A | Execution error |
| `prompt:complete` | Main → Renderer | `{ executionId: string, providerId: string, response: ResponsePayload }` | N/A | Execution complete |

#### Error Payload Schema

```typescript
interface ErrorPayload {
  code: 'NETWORK_TIMEOUT' | 'RATE_LIMITED' | 'AUTH_EXPIRED' | 'PROVIDER_ERROR' | 'PARSE_ERROR' | 'OFFLINE';
  message: string;
  retryable: boolean;
  retryAfterMs?: number;  // For rate limiting
  rawResponse?: string;   // For debugging parse errors
}
```

#### Response Payload Schema

```typescript
interface ResponsePayload {
  content: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  timeToFirstTokenMs: number;
  totalTimeMs: number;
  model: string;
}
```

#### Data Operations

| Channel | Direction | Payload | Response | Description |
|---------|-----------|---------|----------|-------------|
| `data:export` | Renderer → Main | `{ format: 'json' \| 'markdown', types: string[] }` | `{ filePath: string }` | Export user data |
| `data:import` | Renderer → Main | `{ filePath: string }` | `{ success: boolean, imported: number, errors: string[] }` | Import from backup |
| `data:clear` | Renderer → Main | `{ confirm: true }` | `{ success: boolean }` | Clear all local data |

#### Subscription

| Channel | Direction | Payload | Response | Description |
|---------|-----------|---------|----------|-------------|
| `subscription:status` | Renderer → Main | `{}` | `{ status: SubscriptionStatus, daysRemaining?: number }` | Get current status |
| `subscription:checkout` | Renderer → Main | `{ plan: 'monthly' \| 'annual' }` | `{ checkoutUrl: string }` | Get Stripe checkout URL |
| `subscription:validate` | Main → Renderer | `{ status: SubscriptionStatus }` | N/A | Status update from webhook |

### Token Management

```mermaid
flowchart TD
    A[User adds/modifies node] --> B[Calculate node token count]
    B --> C[Update total token count]
    C --> D{Total vs Model Limit}
    D -->|<50%| E[Green indicator]
    D -->|50-80%| F[Yellow indicator]
    D -->|80-100%| G[Red indicator]
    D -->|>100%| H[Block execution + modal]
    H --> I[Suggest: Remove nodes or truncate]
```

**Token Limits by Model:**

| Model | Context Window |
|-------|----------------|
| ChatGPT 4o | 128,000 tokens |
| Claude Opus | 200,000 tokens |
| Gemini Pro | 1,000,000 tokens |
| Grok | 131,072 tokens |

---

## 7. Data Models

### User

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | Primary Key | Unique identifier |
| email | string | max 255 chars, nullable | User email (for receipts, optional) |
| display_name | string | max 100 chars, nullable | User's preferred name |
| subscription_status | enum | trial, active, cancelled, expired, grace_period | Current subscription state |
| trial_started_at | timestamp | ISO 8601, required | When trial began (set on first launch) |
| trial_ends_at | timestamp | ISO 8601, computed | trial_started_at + 7 days |
| grace_period_ends_at | timestamp | ISO 8601, computed | trial_ends_at + 3 days |
| subscription_started_at | timestamp | ISO 8601, nullable | When paid subscription began |
| subscription_expires_at | timestamp | ISO 8601, nullable | When current period ends |
| stripe_customer_id | string | nullable | Stripe customer identifier |
| stripe_subscription_id | string | nullable | Stripe subscription identifier |
| plan_type | enum | monthly, annual, nullable | Current plan type |
| prompts_sent_count | integer | default 0 | Total prompts sent (for paywall display) |
| created_at | timestamp | ISO 8601 | Account creation time |
| updated_at | timestamp | ISO 8601 | Last modification time |

**Subscription Status State Machine:**
```mermaid
stateDiagram-v2
    [*] --> trial: First Launch
    trial --> grace_period: Day 7 (no subscription)
    trial --> active: User subscribes
    grace_period --> expired: Day 10 (no subscription)
    grace_period --> active: User subscribes
    expired --> active: User subscribes
    active --> cancelled: User cancels
    cancelled --> expired: Period ends
    cancelled --> active: User resubscribes
```

### Memory

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | Primary Key | Unique identifier |
| title | string | max 100 chars, required | Display title |
| content | string | max 10,000 chars, required | Memory content (Markdown) |
| category | enum | personal, professional, preferences, facts, other | Organization category |
| tags | string[] | max 10 tags | Searchable tags |
| created_at | timestamp | ISO 8601 | Creation time |
| updated_at | timestamp | ISO 8601 | Last modification time |
| token_count | integer | computed on save | Token count for budget |

### Instruction

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | Primary Key | Unique identifier |
| title | string | max 100 chars, required | Display title |
| content | string | max 5,000 chars, required | Instruction content |
| scope | enum | global, project, prompt | Application scope |
| priority | integer | 1-10 | Injection order (higher first) |
| project_id | UUID | nullable FK | Associated project (if project scope) |
| is_active | boolean | default true | Enable/disable toggle |
| created_at | timestamp | ISO 8601 | Creation time |
| updated_at | timestamp | ISO 8601 | Last modification time |
| token_count | integer | computed on save | Token count for budget |

### Context

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | Primary Key | Unique identifier |
| title | string | max 100 chars, required | Display title |
| content | string | max 50,000 chars, required | Context content |
| project_id | UUID | required FK | Parent project |
| source_type | enum | manual, file_upload, url_import, clipboard | Content source |
| source_reference | string | nullable | File path or URL |
| tags | string[] | max 10 tags | Cross-project discovery |
| created_at | timestamp | ISO 8601 | Creation time |
| updated_at | timestamp | ISO 8601 | Last modification time |
| token_count | integer | computed on save | Token count for budget |

### Project

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | Primary Key | Unique identifier |
| name | string | max 50 chars, required | Project name |
| description | string | max 500 chars | Project description |
| color | string | hex color code | Visual identifier |
| icon | string | emoji or icon ID | Visual identifier |
| default_models | string[] | provider IDs | Pre-selected models |
| default_canvas_layout_id | UUID | nullable FK | Default canvas template |
| is_deletable | boolean | default true | false for system projects |
| created_at | timestamp | ISO 8601 | Creation time |
| updated_at | timestamp | ISO 8601 | Last modification time |

### CanvasLayout

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | Primary Key | Unique identifier |
| name | string | max 50 chars, required | Layout name |
| project_id | UUID | nullable FK | null = global template |
| nodes | JSON | array | Node positions and references |
| edges | JSON | array | Edge definitions |
| zoom | float | 0.25-4.0 | Saved zoom level |
| pan_x | float | | Saved pan X position |
| pan_y | float | | Saved pan Y position |
| created_at | timestamp | ISO 8601 | Creation time |
| updated_at | timestamp | ISO 8601 | Last modification time |

### Provider

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | string | Primary Key | e.g., 'openai', 'anthropic' |
| display_name | string | required | User-facing name |
| logo_path | string | required | Path to logo asset |
| auth_type | enum | browser_session, api_key, oauth | Authentication method |
| auth_status | enum | authenticated, expired, not_configured | Current status |
| session_data_path | string | | Path to session partition |
| default_model | string | | Selected model ID |
| available_models | string[] | | List of model options |
| context_window_size | integer | | Token limit |
| supports_streaming | boolean | | Streaming capability |
| injection_method | enum | dom_injection, api_call | How prompts are sent |

### PromptExecution

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | Primary Key | Unique identifier |
| project_id | UUID | FK | Associated project |
| raw_prompt | string | required | User's typed prompt |
| assembled_prompt | string | required | Full prompt with injections |
| connected_memory_ids | UUID[] | | Attached memories |
| connected_instruction_ids | UUID[] | | Attached instructions |
| connected_context_ids | UUID[] | | Attached contexts |
| target_providers | string[] | | Which models received prompt |
| execution_mode | enum | parallel, sequential, single | Execution strategy |
| responses | JSON | keyed by provider_id | Response data per model |
| total_tokens_used | integer | | Aggregate token usage |
| execution_started_at | timestamp | ISO 8601 | Start time |
| execution_completed_at | timestamp | ISO 8601 | End time |

### Entity Relationship Diagram

```mermaid
erDiagram
    Project ||--o{ Context : contains
    Project ||--o{ CanvasLayout : has
    Project ||--o{ Instruction : "may have"
    Project ||--o{ PromptExecution : logs

    Memory ||--o{ PromptExecution : "attached to"
    Instruction ||--o{ PromptExecution : "attached to"
    Context ||--o{ PromptExecution : "attached to"

    Provider ||--o{ PromptExecution : "executes on"

    Project {
        UUID id PK
        string name
        string description
        string color
        string icon
    }

    Memory {
        UUID id PK
        string title
        string content
        enum category
        int token_count
    }

    Instruction {
        UUID id PK
        string title
        string content
        enum scope
        int priority
        UUID project_id FK
    }

    Context {
        UUID id PK
        string title
        string content
        UUID project_id FK
        enum source_type
    }

    CanvasLayout {
        UUID id PK
        string name
        UUID project_id FK
        JSON nodes
        JSON edges
    }

    Provider {
        string id PK
        string display_name
        enum auth_status
        int context_window_size
    }

    PromptExecution {
        UUID id PK
        UUID project_id FK
        string raw_prompt
        string assembled_prompt
        JSON responses
    }
```

---

## 8. User Flows

### First-Time Setup

```mermaid
flowchart TD
    A[Launch App] --> B[Welcome Screen]
    B --> C{Skip Tutorial?}
    C -->|No| D[Connect First Provider]
    C -->|Yes| E[Go to Main App]
    D --> F[Provider Selection]
    F --> G[Open Provider Login]
    G --> H{Auth Successful?}
    H -->|Yes| I[Create First Project]
    H -->|No| J[Show Error]
    J --> K[Retry Option]
    K --> G
    I --> L[Add First Memory - Optional]
    L --> M[Canvas Tutorial]
    M --> N[Execute First Prompt]
    N --> O[Setup Complete]
    O --> E
```

### Compose and Execute Prompt

```mermaid
flowchart TD
    A[Open Project] --> B[Type Prompt in Canvas]
    B --> C[Drag Memory Nodes to Canvas]
    C --> D[Draw Connections to Prompt Node]
    D --> E[Add Instruction Nodes]
    E --> F[Add Context Nodes]
    F --> G[Select Target Models]
    G --> H{Check Token Budget}
    H -->|Under Limit| I[Click Execute]
    H -->|Over Limit| J[Warning Modal]
    J --> K{User Action}
    K -->|Remove Content| L[Remove Nodes]
    L --> H
    K -->|Truncate| M[Auto-Truncate]
    M --> H
    K -->|Override| I
    I --> N{Execution Mode}
    N -->|Parallel| O[Send to All Models Simultaneously]
    N -->|Sequential| P[Send to First Model]
    N -->|Single| Q[Send to Selected Model]
    O --> R[Display Responses Side-by-Side]
    P --> S[Display First Response]
    S --> T{More Models?}
    T -->|Yes| U[Send to Next Model]
    U --> S
    T -->|No| R
    Q --> V[Display Single Response]
    R --> W[Compare / Save / Continue]
    V --> W
```

### Save and Reuse Canvas Layout

```mermaid
flowchart TD
    A[Compose Prompt on Canvas] --> B[Arrange Nodes]
    B --> C[Create Connections]
    C --> D[Cmd/Ctrl + S]
    D --> E[Name the Layout]
    E --> F{Save to Project?}
    F -->|Yes| G[Layout Saved to Current Project]
    F -->|No - Global| H[Layout Saved as Global Template]
    G --> I[Later: Open Project]
    H --> I
    I --> J[Open Layouts Panel]
    J --> K[Select Saved Layout]
    K --> L[All Nodes and Connections Restored]
    L --> M[Modify Prompt Text]
    M --> N[Execute with Same Context Structure]
```

### Subscription Flow

```mermaid
flowchart TD
    A[Trial Ends] --> B[Paywall Modal Appears]
    B --> C{User Decision}
    C -->|Subscribe| D[Click Subscribe Button]
    C -->|Dismiss| E[Grace Period - 3 Days]
    C -->|Export Data| F[Download Data Archive]
    D --> G[Select Plan: Monthly/Annual]
    G --> H[Stripe Checkout Opens]
    H --> I[Enter Payment Details]
    I --> J{Payment Successful?}
    J -->|Yes| K[Stripe Webhook]
    J -->|No| L[Show Error]
    L --> M[Retry Payment]
    M --> I
    K --> N[Validate Subscription]
    N --> O[PRO Badge Displayed]
    O --> P[Full Access Restored]
    E --> Q{Day 10 - Grace Ends}
    Q --> R[Soft Paywall Active]
    R --> S[Can View, Cannot Execute]
    S --> B
```

---

## 9. Non-Functional Requirements

### Performance Requirements

| Metric | Target | Measurement Method |
|--------|--------|-------------------|
| App launch time | <3 seconds to interactive | Cold start to first canvas render |
| Canvas render (100 nodes) | <16ms frame time (60fps) | Browser DevTools frame profiler |
| Prompt assembly | <100ms for 50 connected nodes | Performance.now() timing |
| Memory footprint | <500MB RAM with 5 provider sessions | OS memory profiler |
| Local search (1000 items) | <100ms | Performance.now() timing |
| First contentful paint | <1.5 seconds | Lighthouse metric |
| Input latency | <50ms | User input to UI response |

### Security Requirements

| Requirement | Implementation | Priority |
|-------------|----------------|----------|
| Credential storage | OS keychain integration (keytar library) | P0 |
| Session isolation | Electron partition per provider | P0 |
| Data at rest encryption | AES-256 for SQLite database | P0 |
| Memory safety | No credentials in memory longer than needed | P0 |
| Update security | Code-signed binaries, auto-update via Electron | P1 |
| No telemetry without consent | Explicit opt-in for analytics | P0 |
| Content Security Policy | Strict CSP headers in renderer | P1 |

### Accessibility Requirements

| Requirement | WCAG Level | Implementation |
|-------------|------------|----------------|
| Full keyboard navigation | AA | Tab order, focus indicators |
| Screen reader compatibility | AA | ARIA labels, roles, live regions |
| High contrast theme | AA | Alternative color scheme |
| Minimum touch target | AA | 44x44px minimum |
| Text scaling | AA | Support 200% zoom without loss |
| Motion reduction | AAA | Respect prefers-reduced-motion |
| Focus visibility | AA | 2px outline on focus |

### Platform Support

| Platform | Version | Status |
|----------|---------|--------|
| macOS (Apple Silicon) | 12+ | Initial Release |
| macOS (Intel) | 12+ | Initial Release |
| Windows | 10+ | Initial Release |
| Linux (Ubuntu) | 22.04+ | Future (v1.5) |
| Web | Modern browsers | Future (v2.0, reduced functionality) |

### Reliability Requirements

| Metric | Target |
|--------|--------|
| Crash rate | <0.1% of sessions |
| Data loss incidents | Zero tolerance |
| Auto-recovery | Resume from crash with unsaved work |
| Offline capability | Full local functionality without network |

---

## 10. Milestones & Roadmap

### MVP (v0.1)

**Features:**
- F001: Multi-Provider Auth (ChatGPT, Claude only)
- F002: Memory Management (basic CRUD)
- F005: Canvas Composition (basic connections)
- F006: Multi-Model Execution (parallel only, 2 models)

**Success Criteria:**
- 10 beta users complete 50+ prompts each
- No data loss incidents
- Core flow completable in <60 seconds
- Crash rate <1%

### Beta (v0.5)

**Features:**
- F001: Add Gemini, Grok, local models
- F003: Instructions Management
- F004: Context Management (manual + file upload)
- F006: Add sequential execution
- F007: Project Management
- F009: Keyboard shortcuts

**Success Criteria:**
- 100 beta users
- NPS > 40
- Crash rate < 0.1%
- 80% feature discovery rate

### Launch (v1.0)

**Features:**
- F004: URL import for contexts
- F008: Conversation history
- F010: Full settings panel
- F011: Subscription & Billing (Stripe integration)
- Polish: animations, onboarding, help documentation

**Success Criteria:**
- Public launch
- 1,000 downloads in first week
- 4.5+ star rating on Product Hunt
- 5% trial-to-paid conversion in first month
- <0.05% crash rate

### Post-Launch Roadmap

| Version | Focus Area | Key Features |
|---------|------------|--------------|
| v1.1 | Stability | Bug fixes, performance optimization |
| v1.2 | Import/Export | Canvas layout export as JSON |
| v1.5 | Platform Expansion | Linux support |
| v2.0 | Cloud Sync | CRDT-based sync, multi-device |
| v2.5 | Collaboration | Shared templates, team features |

---

## 11. Product Decisions & Rationale

### Q1: API vs. Browser Sessions

**Decision:** Support both browser sessions (default) and API keys (power-user option).

**Rationale:**
- Browser sessions provide frictionless onboarding—users don't need API keys
- API keys offer reliability for power users who want control over quotas
- Some users prefer not to give app access to their main account

**Implementation:**
- Settings toggle per provider: "Use API key instead of browser session"
- API key stored in OS keychain alongside session credentials
- Visual indicator shows which auth method is active per provider

### Q2: Rate Limiting Strategy

**Decision:** Implement per-provider rate limit tracking with visual indicators. Auto-throttle when approaching limits with queue for requests.

**Rationale:**
- Different providers have different rate limits
- Users shouldn't hit unexpected errors
- Transparency builds trust

**Implementation:**
- Track requests per provider in rolling 1-minute and 1-hour windows
- Yellow warning at 70% of known limit, red at 90%
- Queue UI shows pending requests when throttled
- User can override throttle with confirmation ("Send anyway")

### Q3: Canvas Layout Sharing

**Decision:** Deferred to v2. Focus on personal use and core value proposition first.

**Rationale:**
- Sharing introduces complexity (account system, permissions, discovery)
- Core value is personal productivity, not collaboration
- Reduces scope for initial launch

**Future Scope:**
- v1.5: Export layout as JSON file
- v2.0: Share via link with optional password
- v2.5: Public template gallery

### Q4: Monetization Model

**Decision:** Free 7-day trial, then $19/month subscription ($190/year annual).

**Rationale:**
- Trial allows users to experience full value before committing
- $19/month reflects power-user positioning
- Annual discount (2 months free) reduces churn
- No feature gating—simpler to explain and maintain

**Implementation:**
- Track `first_launched_at` timestamp per user
- Gentle upgrade prompts starting day 5
- 3-day grace period after trial expires
- Stripe for payment processing

---

## 12. Risks & Mitigations

### Technical Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Provider blocks automation | Medium | High | Implement stealth mode, respect robots.txt, maintain manual fallback |
| Provider API changes break DOM injection | High | Medium | Abstract injection layer, monitor for changes, rapid response team |
| Electron memory bloat with 5+ BrowserViews | Medium | Medium | Lazy-load inactive sessions, implement session hibernation |
| Token counting inaccuracy across models | Low | Low | Use tiktoken for OpenAI, provider-specific tokenizers for others |
| SQLite performance at scale | Low | Medium | Index optimization, consider migration to IndexedDB for v2 |

### Business Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Low trial-to-paid conversion | Medium | High | Optimize onboarding, A/B test pricing, add usage insights in paywall |
| User churn after first month | Medium | High | Build habit-forming features, usage notifications, content calendar |
| Competition from native multi-model features | Medium | High | Double down on visual composition differentiation, faster iteration |
| Pricing sensitivity | Low | Medium | Test pricing with cohorts, consider lower tier for light users |

### Legal/Compliance Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Provider ToS violation claims | Medium | High | Legal review of ToS, prepare response, consider API-only fallback |
| GDPR/privacy compliance | Low | High | Local-first architecture, no data collection without consent |
| Copyright issues with imported content | Low | Medium | User responsibility disclaimer, no content hosting |

---

## 13. Appendix: Wireframe Descriptions

### Main Application Window

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [OmniLLM]  [🔵 Project: SecurityPal Q4 ▼]              [⚙️] [👤] [PRO]     │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌───────────────┐ ┌─────────────────────────────────────┐ ┌───────────────┐ │
│ │ SIDEBAR       │ │ CANVAS                              │ │ RESPONSES     │ │
│ │               │ │                                     │ │               │ │
│ │ ▼ Memories    │ │    ┌────────┐     ┌────────┐       │ │ [ChatGPT]     │ │
│ │   🟣 My Role  │ │    │Memory 1│────▶│        │       │ │ [Claude] ●    │ │
│ │   🟣 Prefs    │ │    └────────┘     │ PROMPT │       │ │               │ │
│ │               │ │    ┌────────┐     │  NODE  │       │ │ Based on your │ │
│ │ ▼ Instructions│ │    │Memory 2│────▶│        │       │ │ context as    │ │
│ │   🟢 Concise  │ │    └────────┘     └────────┘       │ │ CEO...        │ │
│ │   🟢 Formal   │ │                        ▲           │ │               │ │
│ │               │ │    ┌────────────┐      │           │ │               │ │
│ │ ▼ Contexts    │ │    │Instruction │──────┘           │ │               │ │
│ │   🟠 Q3 Doc   │ │    └────────────┘                  │ │               │ │
│ │   🟠 Roadmap  │ │                                     │ │               │ │
│ │               │ │                                     │ │               │ │
│ └───────────────┘ └─────────────────────────────────────┘ └───────────────┘ │
│ ┌───────────────────────────────────────────────────────────────────────────┤
│ │ [ChatGPT ✓] [Claude ✓] [Gemini ○] [Grok ○]   ████████░░ 45k/128k tokens  │
│ │                                                        [▶ Execute]       │
│ └───────────────────────────────────────────────────────────────────────────┘
└─────────────────────────────────────────────────────────────────────────────┘
```

**Layout Breakdown:**
- **Header (48px):** App logo, project selector, settings, user menu, subscription badge
- **Sidebar (240px fixed):** Collapsible sections for Memories, Instructions, Contexts
- **Canvas (flexible):** Main workspace with infinite pan/zoom
- **Response Panel (320px, resizable):** Tabbed or side-by-side response display
- **Bottom Toolbar (56px):** Model selection, token budget, execute button

### Settings Panel

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Settings                                                           [✕]     │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐ ┌───────────────────────────────────────────────────────┤
│ │ CATEGORIES      │ │ PROVIDERS                                            │
│ │                 │ │                                                       │
│ │ ● General       │ │ ┌─────────────────────────────────────────────────┐  │
│ │ ○ Providers     │ │ │ 🤖 ChatGPT                          [Connected] │  │
│ │ ○ Canvas        │ │ │ Auth: Browser Session                           │  │
│ │ ○ Privacy       │ │ │ Model: GPT-4o ▼                                 │  │
│ │ ○ Advanced      │ │ │ [Disconnect] [Use API Key Instead]              │  │
│ │ ○ Billing       │ │ └─────────────────────────────────────────────────┘  │
│ │                 │ │                                                       │
│ │                 │ │ ┌─────────────────────────────────────────────────┐  │
│ │                 │ │ │ 🟣 Claude                          [Connected]  │  │
│ │                 │ │ │ Auth: Browser Session                           │  │
│ │                 │ │ │ Model: Claude 3.5 Sonnet ▼                      │  │
│ │                 │ │ │ [Disconnect] [Use API Key Instead]              │  │
│ │                 │ │ └─────────────────────────────────────────────────┘  │
│ │                 │ │                                                       │
│ │                 │ │ ┌─────────────────────────────────────────────────┐  │
│ │                 │ │ │ 🔷 Gemini                       [Not Connected] │  │
│ │                 │ │ │                                                 │  │
│ │                 │ │ │ [Connect with Google]                           │  │
│ │                 │ │ └─────────────────────────────────────────────────┘  │
│ └─────────────────┘ └───────────────────────────────────────────────────────┤
└─────────────────────────────────────────────────────────────────────────────┘
```

### Canvas Node Details

**Prompt Node (Expanded):**
```
┌─────────────────────────────────────────────────────────────┐
│ 💬 YOUR PROMPT                                    [245 tk] │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Help me draft a strategy document for Q4.                 │
│  Focus on:                                                  │
│  - Revenue growth targets                                   │
│  - Team expansion plans                                     │
│  - Key product milestones                                   │
│                                                             │
│  [Markdown Preview Toggle]                                  │
├─────────────────────────────────────────────────────────────┤
│ ○ ─────────────────────────────────────────────────────── ○ │
└─────────────────────────────────────────────────────────────┘
     ▲                                              ▲
     │                                              │
   (connection handles for incoming edges)
```

**Memory/Instruction/Context Node:**
```
┌─────────────────────────────────────┐
│ 🟣 My Role             [125 tokens]│
├─────────────────────────────────────┤
│ I am the CEO of SecurityPal, a     │
│ B2B SaaS company focused on...     │
├─────────────────────────────────────┤
○─────────────────────────────────────○
   (connection handle for outgoing edge)
```

### Paywall Modal

```
┌─────────────────────────────────────────────────────────────┐
│                                                         [✕] │
│                                                             │
│              🚀 Upgrade to OmniLLM Pro                      │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐  │
│   │  📊 Your Trial Summary                               │  │
│   │                                                      │  │
│   │  Prompts sent: 47                                    │  │
│   │  Models used: ChatGPT, Claude, Gemini                │  │
│   │  Time saved: ~2.5 hours                              │  │
│   └─────────────────────────────────────────────────────┘  │
│                                                             │
│   ┌──────────────────────┐  ┌──────────────────────┐       │
│   │      MONTHLY         │  │       ANNUAL         │       │
│   │                      │  │                      │       │
│   │      $19/mo          │  │      $190/yr         │       │
│   │                      │  │    Save $38/year     │       │
│   │                      │  │                      │       │
│   │   [  Subscribe  ]    │  │   [  Subscribe  ]    │       │
│   └──────────────────────┘  └──────────────────────┘       │
│                                                             │
│   ✓ Unlimited prompts    ✓ All providers                   │
│   ✓ Unlimited memories   ✓ Priority support                │
│                                                             │
│                    Not ready yet?                           │
│              [Export your data and go]                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | January 2026 | Product Team | Initial implementation-ready PRD |

---

*This document is implementation-ready. All features include numbered acceptance criteria, data models are fully specified, and technical architecture is defined with sufficient detail for engineering to begin development.*
