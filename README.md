# Blog Application Prototypes

This repository contains three distinct partial blog application prototypes developed for Software Engineering students. The prototypes are built using three popular JavaScript/TypeScript frameworks: **React**, **Vue.js**, and **Next.js**. 

The purpose of these prototypes is to demonstrate and compare the syntax, structure, and capabilities of these frameworks when building identical core functionality.

## Core Features
Each of the three applications features an identical set of core capabilities:
- **Homepage Display**: Automatically displays the last three most recent blog entries.
- **Search Functionality**: Includes a search bar to filter visible blog posts by title in real-time.
- **Data Persistence**: Uses browser `localStorage` to simulate a database.
- **Full CRUD Support**: 
  - **Create**: A dedicated `/new` route with a form to publish new posts.
  - **Read**: Posts are displayed on the homepage.
  - **Update**: An `/edit` route to modify existing posts.
  - **Delete**: A button on the homepage to instantly remove a post.
- **Styling**: Polished, responsive user interfaces powered by **Tailwind CSS**.

## Directory Structure
The repository is divided into three standalone project directories:
- `/react-blog` (React 18 + Vite + TypeScript)
- `/vue-blog` (Vue 3 + Vite + TypeScript)
- `/next-blog` (Next.js 15 App Router + TypeScript)

---

## Running the Prototypes

### 1. React Prototype (`react-blog`)
**To Run:**
```bash
cd react-blog
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.

**To Run Unit Tests:**
The React project includes a Jest and React Testing Library setup to verify the homepage rendering logic.
```bash
npm run test
```

### 2. Vue Prototype (`vue-blog`)
**To Run:**
```bash
cd vue-blog
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 3. Next.js Prototype (`next-blog`)
**To Run:**
```bash
cd next-blog
npm install
npm run dev
```
Open `http://localhost:3000/` in your browser.

---

## Framework Comparison
For a detailed analysis of the strengths, weaknesses, learning curves, and performance of each framework as used in this project, please refer to the `framework_comparison.md` file (or the artifacts provided).
