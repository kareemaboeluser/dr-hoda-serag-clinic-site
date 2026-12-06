import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';

createRoot(document.getElementById('root')!).render(<App />);

const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
  : null;

requestAnimationFrame(() => {
  document.body.classList.add('ready');
  const targets = document.querySelectorAll('.h-lede .ln, .p-plate-wrap, .h-band, .rv');
  if (io) targets.forEach((t) => io.observe(t));
  else targets.forEach((t) => t.classList.add('in'));
});
