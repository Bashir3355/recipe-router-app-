import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
} from "react-router";

import "./app.css";

export function meta() {
  return [
    { title: "Recipe Gallery" },
    { name: "description", content: "React Router Recipe Gallery" },
  ];
}

export default function App() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>

      <body>
        <nav className="navbar">
          <h2>Recipe Gallery</h2>

          <div>
            <Link to="/">Home</Link>
            <Link to="/gallery">Gallery</Link>
          </div>
        </nav>

        <main className="container">
          <Outlet />
        </main>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}