# OmniLLM Browser - Claude Code Workflow Guide

## Prerequisites

1. **Node.js 18+** installed
2. **Claude Code** installed and authenticated:
   ```bash
   npm install -g @anthropic-ai/claude-code
   claude login
   ```

---

## Phase 1: Generate the PRD

### Step 1: Create project folder and add files

```bash
mkdir omnillm-browser
cd omnillm-browser
```

Move both YAML files into this directory:
- `multi-llm-browser-prd-prompt.yaml`
- `omnillm-scaffold-prompt.yaml`

### Step 2: Launch Claude Code

```bash
claude
```

### Step 3: Generate PRD

Paste this prompt:

```
Read multi-llm-browser-prd-prompt.yaml carefully.

Following the instructions and output_instructions sections, generate a complete 
PRD as PRD.md. Include all Mermaid diagrams inline. Every feature must have 
numbered acceptance criteria. Be thorough and implementation-ready.
```

### Step 4: Review PRD

```
Show me PRD.md and summarize the 11 features.
```

---

## Phase 2: Scaffold the Codebase

### Step 5: Generate project skeleton

```
Read omnillm-scaffold-prompt.yaml and PRD.md.

Following the execution_checklist, create the complete project skeleton. 
Create every file specified in project_structure. Include TODO comments 
referencing feature IDs from the PRD.

After creating files, run:
1. npm install
2. npm run dev

Confirm the app launches with the basic UI described in initial_ui.
```

### Step 6: Verify it works

Claude Code should run `npm run dev` and confirm the Electron app opens. If there are errors, it will fix them.

---

## Phase 3: Build Features (Incremental)

Use these prompts to build features one at a time:

### F001: Multi-Provider Authentication

```
Implement F001 (Multi-Provider Authentication) as specified in PRD.md.

Start with ChatGPT and Claude only. Create:
1. Provider auth modal with embedded BrowserView
2. Session persistence in isolated partitions  
3. Auth status indicators in the toolbar
4. IPC handlers for auth flow

Test by authenticating with one provider.
```

### F002: Memory Management

```
Implement F002 (Memory Management) as specified in PRD.md.

Create:
1. Full CRUD operations in memory-store.ts
2. SQLite persistence via IPC
3. MemoryPanel UI with add/edit/delete
4. Search and filtering
5. Drag-to-canvas functionality

Test by creating, editing, and deleting memories.
```

### F005: Visual Canvas (Core Feature)

```
Implement F005 (Visual Canvas Prompt Composition) as specified in PRD.md.

Create:
1. Drag memories/instructions/contexts from sidebar to canvas
2. Connection drawing between nodes and PromptNode
3. Injection order labels on edges
4. Real-time token budget visualization
5. Prompt assembly logic in usePromptAssembly hook

Test by connecting 3 nodes to prompt and verifying assembled output.
```

### F006: Multi-Model Execution

```
Implement F006 (Multi-Model Execution) as specified in PRD.md.

Create:
1. Model selection UI in toolbar
2. Parallel execution mode (send to all selected)
3. Response streaming and display
4. Tabbed and side-by-side response views
5. Copy/save/regenerate actions

Test by sending same prompt to 2 models and comparing responses.
```

---

## Useful Claude Code Commands

| Task | Prompt |
|------|--------|
| Fix lint errors | `Run npm run lint and fix all errors` |
| Add tests | `Write unit tests for prompt-assembler.ts using Vitest` |
| Debug issue | `The canvas isn't rendering nodes. Debug and fix.` |
| Add feature detail | `Add keyboard shortcuts from F009 to the canvas component` |
| Review code | `Review the security of electron/preload/index.ts` |
| Refactor | `Refactor the sidebar panels to reduce code duplication` |
| Document | `Add JSDoc comments to all exported functions in lib/` |

---

## Recommended Build Order

1. **MVP (Week 1-2)**
   - F001: Auth (ChatGPT + Claude)
   - F002: Memories
   - F005: Canvas (basic)
   - F006: Execution (single model)

2. **Core Loop (Week 3-4)**
   - F005: Canvas (full connections)
   - F006: Parallel execution
   - F003: Instructions
   - F004: Contexts

3. **Polish (Week 5-6)**
   - F007: Projects
   - F009: Keyboard shortcuts
   - F010: Settings

4. **Launch Prep (Week 7-8)**
   - F008: History
   - F011: Subscriptions
   - F001: Add Gemini, Grok, local models
   - Testing & bug fixes

---

## Tips

- **Work incrementally**: One feature at a time, test after each
- **Commit often**: `git commit -m "Implement F002: Memory CRUD"`
- **Ask for tests**: Claude Code writes good tests if you ask
- **Debug together**: Paste error messages and Claude Code will diagnose
- **Refactor as you go**: Ask Claude Code to clean up before moving on

---

## Getting Help

If Claude Code gets stuck or produces errors:

```
The app is crashing on launch. Here's the error:
[paste error]

Debug this and fix it.
```

Or for architecture questions:

```
I'm not sure how to structure the IPC communication for provider auth. 
Review the current approach in electron/main/ipc-handlers.ts and suggest improvements.
```
