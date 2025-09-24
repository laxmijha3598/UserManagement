# User Management Dashboard

A clean React (CRA-style) application demonstrating a User Management Dashboard built on top of JSONPlaceholder `/users` API.

## Features
- View users in a sortable, searchable, filterable table
- Add, edit, delete users (simulated by JSONPlaceholder)
- Pagination with 10/25/50/100 page size
- Responsive UI, keyboard-accessible modals
- Client-side validation and friendly error messages
- Modular services and hooks
- Unit tests for service layer

## Tech
- React 18 with JSX (Create React App style)
- Axios for HTTP
- Testing Library + Jest

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install
```bash
npm install
```

### Run Dev Server
```bash
npm start
```
App runs at `http://localhost:3000`.

### Run Tests
```bash
npm test
```

### Build
```bash
npm run build
```

## Source Structure
```
src/
  App.jsx
  index.js
  styles/
    index.css
  services/
    apiClient.js
    userService.js
  features/
    users/
      UserDashboard.jsx
      useUsers.js
      components/
        UserFormModal.jsx
        FilterModal.jsx
      __tests__/
        userService.test.js
public/
  index.html
```

## Design Notes & Assumptions
- JSONPlaceholder returns placeholder users; we map `name` to `firstName`/`lastName` and `company.name` to `department`.
- Create/update/delete are simulated by the API; we update the UI optimistically and reconcile errors if any.
- Sorting is client-side due to the mock API; for real backends prefer server-side pagination/sort/filter.
- Minimal CSS is included for a clean, responsive layout without external UI kits.

## Validation & Error Handling
- Form validates required fields and email format.
- API errors show a banner message; updates are optimistic with rollback on failure.

## Improvements (with more time)
- Extract reusable table with column config and virtualization for large data.
- Add React Query for caching, retries, and status management.
- Add more tests (components, hooks) and CI.
- Add e2e tests with Playwright.
- Add accessibility enhancements (focus traps in modals, ARIA labels on sort buttons).

## Commit Hygiene
- Start with an initial scaffold commit.
- Commit services, components, tests in logical increments.

## Deployment
- Any static host that serves the `build/` output will work.

## License
MIT
