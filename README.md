# Life Planner

A life planner application built with **React.js** and **Tailwind CSS**, prepared as part of the Web Development – JavaScript Project Guidelines.

![Screenshot](screenshots/ana-sayfa.png)

## Features (CRUD)

| Operation | How? |
|---|---|
| **Create** | Enter a title, note, category, due date and priority in the form, then click "+ Add" |
| **Read** | To Do / Completed filter, category filter and search; sorted by due date |
| **Update** | Edit with the pencil icon, mark as completed with the circle |
| **Delete** | Trash can icon (with confirmation) and "Delete completed" |

Also included: categories (Travel, Sports, Gifts, Health, Social, Home & Living), "X days left / overdue" warnings, sample plans on first launch, priority labels, statistics cards, a progress bar and a mobile-friendly design.

## Priorities

The remaining time is not highlighted on every card. It turns into a large countdown badge only when the plan falls within the **threshold set by its priority**. The emphasis increases as the date approaches:

| Priority | Highlighting starts |
|---|---|
| High | 21 days before |
| Medium | 10 days before |
| Low | 4 days before |

As time runs out, the badge first appears outlined (subtle), then filled with terracotta (strong), and finally with thick stripes and a ring (critical). Plans on their last day and overdue plans are always at the critical level. Plans outside the threshold show only a muted "X days left" text. The thresholds can be changed via `URGENCY_THRESHOLD_DAYS` in `src/interfaces/Task.js`.

## Colors

The interface uses only 6 colors, with soft gradient transitions between them on the background and cards:

| Color | Code | Usage |
|---|---|---|
| Deep | `#082a36` | Page background (dark end) |
| Forest | `#0f4454` | Page background (middle), card text |
| Teal | `#1d6275` | Page background (light end), buttons |
| Sand | `#cab5a7` | Cards (dark end) |
| Cream | `#e8ddd3` | Cards (light end), form fields |
| Accent | `#b84a2e` | Urgency badges and high priority |

The colors are defined in `src/index.css`.

## Technologies Used

- React 18
- Vite 6
- Tailwind CSS 4
- LocalStorage

## Folder Structure

```
src/
├── components/      # Reusable UI components
│   ├── Header.jsx
│   ├── TaskForm.jsx     → Create
│   ├── TaskList.jsx     → Read
│   ├── TaskItem.jsx     → Update / Delete
│   └── FilterBar.jsx
├── pages/
│   └── HomePage.jsx     # Home page, CRUD functions live here
├── interfaces/
│   └── Task.js          # Task data model (JSDoc typedef) and constants
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── main.jsx
└── index.css
```

## Installation and Running

```bash
npm install
npm run dev       
npm run build     
```

Netlify link: https://planner-web-prih.netlify.app/
