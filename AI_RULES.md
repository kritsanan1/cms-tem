# AI Development Rules for Modern Content Planning Platform

This document outlines the technical stack and specific library usage guidelines for developing features within this application. Adhering to these rules ensures consistency, maintainability, and optimal performance.

## Tech Stack Overview

*   **React**: The core JavaScript library for building user interfaces.
*   **TypeScript**: Used for type safety, improving code quality and developer experience.
*   **React Router**: Manages client-side routing, defining navigation paths within the application.
*   **Tailwind CSS**: A utility-first CSS framework for rapid and consistent styling.
*   **Shadcn/ui**: A collection of reusable components built with Radix UI and Tailwind CSS, preferred for UI elements.
*   **Radix UI**: Provides unstyled, accessible components for building high-quality UI.
*   **Lucide React**: A library for easily integrating vector icons into React components.
*   **React DND**: Enables drag-and-drop functionality for interactive elements.
*   **date-fns**: A modern JavaScript date utility library for parsing, validating, manipulating, and formatting dates.
*   **Vite**: The build tool used for a fast development experience and optimized production builds.

## Library Usage Guidelines

*   **UI Components**: Prioritize using components from **shadcn/ui** and **Radix UI**. If a specific component is not available or requires significant customization, create a new, small, and focused custom component in `src/components/`.
*   **Styling**: All styling must be done using **Tailwind CSS** classes. Avoid inline styles or separate CSS files.
*   **Icons**: Use icons exclusively from **lucide-react**.
*   **Routing**: **React Router** (`react-router-dom`) should be used for all navigation. All main application routes should be defined in `src/App.tsx`.
*   **Drag and Drop**: Implement drag-and-drop features using **React DND** (`react-dnd` and `react-dnd-html5-backend`).
*   **Date Manipulation**: For any date parsing, formatting, or manipulation, use **date-fns**.
*   **New Components**: Always create new files for new components or hooks. Components should be kept concise, ideally under 100 lines of code.
*   **Error Handling**: Do not implement `try/catch` blocks unless specifically requested. Errors should be allowed to bubble up for centralized handling.
*   **Responsiveness**: All new UI elements and layouts must be designed to be fully responsive across various screen sizes.
*   **Notifications**: Use toast components to provide user feedback for important events.