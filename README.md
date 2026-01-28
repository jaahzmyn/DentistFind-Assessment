# DentistFind-Assessment

Steps to view the project: 

Clone the repository

git clone <repository-url>
cd <project-folder>


Install dependencies

npm install
# or
yarn install


Start the development server

npm run dev
# or (for Create React App)
npm start


View the app

Open your browser and navigate to:

http://localhost:3000


(or the port shown in your terminal)


1. Component & Styling Decisions

Component structure

I created a single PracticeSummaryCard component that receives all required data via props.

This keeps the card reusable, predictable, and independent of where the data comes from (API, mock data, etc.).

A small wrapper page (PracticeDashboard) is responsible for holding and mapping over practice data, which reflects real-world data flow patterns in React applications.

Styling approach

I used plain CSS scoped to the component for simplicity and clarity.

Since this was a small, self-contained exercise, I avoided external libraries (e.g. Tailwind or UI frameworks) to reduce setup overhead and keep the focus on core React and TypeScript fundamentals.

In a production environment, I would likely use CSS Modules or a design system to ensure better encapsulation and consistency at scale.

Visual consistency & responsiveness

I relied on a consistent spacing system, simple grid layouts, and reusable class names.

The dashboard uses a responsive grid so cards adapt naturally to different screen sizes.

Status indicators use clear color accents to communicate performance at a glance without clutter.

2. Scaling & Real-World Use

Integration into a larger PracticeFuel dashboard

The card is fully driven by the PracticeSummary type, making it easy to integrate with real API responses.

In a larger system, this component could be part of a shared component library and styled via a centralized design system or theme.

Performance status and recommendation logic could be moved to shared utilities or derived from backend-provided rules.

What I would add with one extra day

Accessibility improvements (ARIA labels, better contrast validation, keyboard navigation).

Unit tests for rendering and business logic (e.g. status calculation).

Subtle animations for hover and trend updates.

Theming support and localization for different regions.

Data validation to enforce constraints like the 6-month trend length.

3. Time Management

Approximate time allocation (2 hours total)

Project setup & TypeScript modeling: 15 minutes

Component layout & data flow: 40 minutes

Styling & visual polish: 35 minutes

Trend visualization & status logic: 15 minutes

README explanation & cleanup: 15 minutes

This approach reflects my priority to first establish correct data modeling and component structure, then layer in visual clarity and polish, while leaving enough time to clearly explain decisions.
