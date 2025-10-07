import React from "react";

// This is a name export.
export const logoText = "My E-comerce site";

export default function Header() {
  return (
    <header className="site-header">
      <h1>{logoText}</h1>
      <nav>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}
