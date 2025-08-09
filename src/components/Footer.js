import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Movie-scope. Built with React + TMDB API.</p>
      <p>Contact: dev@example.com | Follow on <a href="https://github.com/">GitHub</a></p>
    </footer>
  );
}
