# Notes App — CRUD Laravel for Rust + Inertia + React

Contoh CRUD sederhana (catatan) memakai **Laravel for Rust 0.1.1**, **Inertia v3**, **React 19**, dan **Tailwind 4**, dengan SQLite.

## Kebutuhan
- Rust **1.99+** (`rustup update`)
- Node.js 20+

## Menjalankan

```bash
cp .env.example .env
cargo run -- key:generate      # isi APP_KEY (seperti php artisan key:generate)
cargo run -- migrate           # buat tabel notes (seperti php artisan migrate)
npm install

# Terminal 1 — Vite (hot reload React)
npm run dev

# Terminal 2 — server Rust
cargo run -- serve
```

Buka http://127.0.0.1:8000

## Struktur (padanan dengan Laravel PHP)

| Laravel for Rust | Laravel PHP |
| --- | --- |
| `src/main.rs` | `bootstrap/app.php` |
| `src/routes.rs` | `routes/web.php` |
| `src/http/notes.rs` | `NoteController` + `FormRequest` |
| `src/http/middleware.rs` | `HandleInertiaRequests` |
| `src/models.rs` | `app/Models/Note.php` |
| `database/migrations/*.rs` | `database/migrations/*.php` |
| `resources/views/app.html` | `app.blade.php` |
| `resources/js/Pages/Notes/*.jsx` | sama persis |

Perintah lain: `cargo run -- route:list`, `cargo run -- migrate:fresh`.

## Build production

```bash
npm run build
cargo build --release
# hasilnya satu binary: target/release/notes-app
./target/release/notes-app serve
```

Di server cukup salin binary, folder `public/`, `resources/views/`, dan `.env`.
Taruh Nginx di depannya sebagai reverse proxy.
