# Recipe Router App

## Overview

Recipe Router App is a simple React Router application that demonstrates file-based routing, dynamic routes, navigation links, and URL parameters using React Router v7.

This project includes:

- Home page
- Gallery page
- Dynamic recipe detail pages
- Navigation bar
- React Router dynamic routing with `useParams()`
- Recipe lookup using JavaScript `find()`

---

# Technologies Used

- React
- React Router v7
- JavaScript
- CSS

---

# Project Structure

```txt
app/
 ├── data/
 │    └── recipes.js
 │
 ├── routes/
 │    ├── _index.jsx
 │    ├── gallery.jsx
 │    └── recipe.$id.jsx
 │
 ├── app.css
 ├── root.tsx
 └── routes.ts
```

---

# Features

## Home Page

- Welcome message
- Navigation button to Gallery page

## Gallery Page

- Displays all recipes
- Each recipe uses a Link component
- Clicking a recipe opens a dynamic detail page

## Recipe Detail Page

- Uses `useParams()` to get recipe ID
- Uses JavaScript `find()` to locate recipe data
- Displays:
  - Recipe image
  - Recipe title
  - Cooking instructions placeholder
- Includes Back to Gallery button

## Navigation Bar

Global navigation bar available on every page:

- Home
- Gallery

---

# How to Install and Run

## 1. Clone Repository

```bash
git clone YOUR_GITHUB_LINK
```

## 2. Open Project

```bash
cd recipe-router-app
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Start Development Server

```bash
npm run dev
```

---

# Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/gallery` | Recipe gallery |
| `/recipe/1` | Recipe detail page |
| `/recipe/2` | Recipe detail page |
| `/recipe/3` | Recipe detail page |

---

# Dynamic Routing

This project uses:

```jsx
useParams()
```

to read the recipe ID from the URL.

Example:

```txt
/recipe/1
```

The recipe is then found using:

```js
recipes.find()
```

---

# Test Cases

## Normal Test Cases

### Test Case 1

- Open Home page
- Verify welcome message appears

### Test Case 2

- Navigate to Gallery page
- Verify all recipe cards display correctly

### Test Case 3

- Click a recipe card
- Verify recipe detail page opens correctly

---

## Edge Test Cases

### Edge Case 1

Open:

```txt
/recipe/999
```

Verify:

```txt
Recipe Not Found
```

appears.

### Edge Case 2

Refresh browser on recipe detail page.

Verify page still loads correctly.

### Edge Case 3

Click Back to Gallery button.

Verify navigation returns to gallery page.

---

# Assignment Requirements Completed

- File-based routing
- Dynamic routes
- useParams hook
- Global navigation
- Link components
- Recipe detail pages
- CSS styling
- Edge case handling

---

# Video Demonstration

The video demonstration includes:

- Home page navigation
- Gallery navigation
- Dynamic recipe routes
- useParams explanation
- Normal test cases
- Edge test cases

---

# Author

Bashir Abdulkadir