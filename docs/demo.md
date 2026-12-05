# Demo: Monday 7 December

20 minutes for a customer's executives. The goal is to show how software development is changing, not to sell anything.

**The one sentence to take away:** developers move from writing code to deciding what gets built and checking it, and the factory does the rest in minutes, around the clock.

## Before Saturday ends

- [ ] **Billing:** Settings → Billing and plans. Fix the failed payment, or raise the Actions spending limit (for example to $50). Nothing runs until this is fixed.
- [ ] **Quotas:** check that the Copilot and Claude quotas have room for about 6 runs.
- [ ] **This repo, `main`:** `factory-events.yml` sits on the default branch, as GitHub only runs event workflows from there.
- [ ] **The App:** install the factory's GitHub App on `todo-demo`, as on asf-demo and portfolio.
- [ ] **Secrets and variables** in `todo-demo` (Settings → Secrets and variables → Actions), copied from asf-demo:
  - variable `FACTORY_APP_CLIENT_ID`;
  - secrets `FACTORY_APP_PRIVATE_KEY`, `COPILOT_GITHUB_TOKEN` and `CLAUDE_CODE_OAUTH_TOKEN`.
- [ ] **Access:** in asf-demo, Settings → Actions → General → Access, allow "repositories owned by the user", so `todo-demo` may call its private `factory.yml`.
- [ ] **Vercel:** import `todo-demo` in the Vercel dashboard (Vite, no settings to change). Every PR then gets a preview link.

## Sunday: rehearsal

1. Post ticket 0 and label it `agent:plan`. Approve the plan, let it build, and merge the PR.
2. Post tickets 1 and 2 and run them the same way. Merge them. These are the finished work you show on Monday.
3. Post ticket 3, run it, and leave its PR open as the fallback for the live part.
4. Write down how long each run took.

## Monday: the 20 minutes

| Min | What | Shows |
| --- | --- | --- |
| 0–3 | Ticket 0, its PR and the running app | The factory built the app from one ticket. |
| 3–8 | Tickets 1 and 2: the plan, the PR, the review and the retro | People decide and check; agents do the work. |
| 8–15 | An executive suggests a feature. The Plan agent asks them 2 or 3 questions, then you label the ticket `agent:plan` | An idea becomes a plan in minutes. |
| 15–20 | The plan the factory wrote, and the PR if it's done; otherwise ticket 3's PR | The loop closes. Send the live PR's link afterwards. |

## Tickets

Post each ticket's title and body as they are.

### 0. A todo app to add, tick off and delete todos

A person keeps a short list of things to do in the browser.

- They type a todo and press Enter to add it to the list. An empty todo isn't added.
- They tick a todo off; it stays in the list, struck through. Ticking it again brings it back.
- They delete a todo.
- The list survives a page reload (`localStorage`).

Build it with Vite, React and TypeScript, tested with Vitest and React Testing Library, as `AGENTS.md` says. `package.json` has the scripts `build` and `test`, next to the `factory:setup` that's already there. Keep it to one page.

### 1. Due dates, with overdue todos in red

A person can give a todo a due date when they add it, or later.

- The date shows next to the todo.
- A todo that isn't done and whose date has passed shows in red.
- Todos without a date still work as before.

### 2. Filter and search the list

A person with many todos finds the ones they need.

- Three filters: All, Open and Done. All is the default.
- A search box narrows the list to todos whose text contains what they typed, ignoring case.
- Filter and search work together.
- When nothing matches, the list says so.

### 3. Quick add: dates from plain language

A person types a todo the way they would say it, and the due date is set for them.

- "call mom tomorrow 3pm" adds "call mom", due tomorrow at 15:00.
- "pay rent friday" adds "pay rent", due this coming Friday.
- Text without a date adds the todo without one, as before.

Use a date-parsing library such as `chrono-node`; no calls to an AI model.
