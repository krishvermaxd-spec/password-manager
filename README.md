# Password Manager

> Every password, one safe place.
>
> **Live demo:** https://password-manager-me-bccd.vercel.app/

A simple password manager built with React, Vite and Tailwind CSS. Entries are saved in the browser's `localStorage`, so no backend or account is needed.

![Password manager screenshot](public/screenshot.png)
## Features

- Add a website URL, username and password (all three fields are required)
- View saved entries in a table
- Show or hide each password individually
- Copy a username or password to the clipboard with one click
- Edit an existing entry
- Delete an entry, with a confirmation prompt
- Empty-state message when nothing is saved yet
- Data persists after a page refresh (`localStorage`)
- Responsive layout for phones, tablets and desktops

## Built With

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

## Getting Started

You need [Node.js](https://nodejs.org/) installed.

```bash
# 1. Clone the repository
git clone https://github.com/YOUR-USERNAME/password-manager.git

# 2. Go into the project folder
cd password-manager

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open the local address shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```
src/
├── components/
│   ├── Manager.jsx   # form, table and all password logic
│   └── Navbar.jsx    # top navigation bar
├── App.jsx
├── main.jsx
└── index.css
public/               # icons used for copy and show/hide
```

## How It Works

- The form values are held in React state.
- **Add** saves a new entry with a unique id to a list and writes the list to `localStorage`.
- **Edit** loads an entry back into the form, then replaces the matching entry on save.
- **Delete** filters the entry out of the list and saves the shorter list.
- On page load, the saved list is read back from `localStorage`.

## Security Note

This is a practice project. Passwords are stored as **plain text** in the browser's `localStorage`, so anyone with access to the browser can read them. Do not store real passwords in it.

## Future Improvements

- Encrypt stored passwords
- Search and filter entries
- Password generator
- A MongoDB and Express version with a backend

## License

This project is open source and free to use for learning.
