import type { Lab } from './types'

export const labs: Lab[] = [
  {
    slug: 'contact-form',
    title: 'Contact Form',
    date: '2026-01-06',
    topic: 'HTML Forms & DOM',
    description: 'A validated contact form that echoes the submitted info back on the page.',
    accent: 'sky',
  },
  {
    slug: 'js-function',
    title: 'JavaScript Functions',
    date: '2026-01-14',
    topic: 'JavaScript Basics',
    description: 'Run a function on click and update the page — the "hello world" of interactivity.',
    accent: 'pink',
  },
  {
    slug: 'responsive-layout',
    title: 'Responsive Layout',
    topic: 'Responsive Design',
    description: 'Flexbox boxes that stack on small screens. Resize the preview to see the breakpoints.',
    accent: 'teal',
  },
  {
    slug: 'login',
    title: 'Login Form Validation',
    topic: 'Events & Validation',
    description: 'A responsive login card with empty-field validation and demo credentials.',
    accent: 'indigo',
  },
  {
    slug: 'json-users',
    title: 'Users from JSON',
    topic: 'API & JSON',
    description: 'Fetch a JSON file and render each user as a card, with loading and error states.',
    accent: 'violet',
  },
  {
    slug: 'palengke-kiosk',
    title: 'Palengke Kiosk',
    topic: 'Database CRUD',
    description: 'Add, edit, search and delete market products. Saved in your browser so it runs on GitHub Pages.',
    accent: 'emerald',
  },
]

export const getLab = (slug: string) => labs.find((l) => l.slug === slug)
