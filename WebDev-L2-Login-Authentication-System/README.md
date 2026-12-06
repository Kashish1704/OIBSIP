# Nova — Login Authentication System

Oasis Infobyte Internship · Web Development & Designing · Level 2 · Task 4

## Features
- Registration with username, email, password and confirmation
- Minimum 8-character password with at least one number
- Duplicate username/email prevention
- Random per-account salt and SHA-256 hash using Web Crypto API
- Login by username or email; generic invalid-credentials error
- Protected dashboard redirects to login without a session
- Logout clears the session; responsive design and show/hide password

## Run
Extract the ZIP, open the folder in VS Code, and run `index.html` with Live Server. Use localhost or HTTPS; Web Crypto API needs a secure context. Do not open directly as `file://`.

## Verify hashing
After registration, Chrome DevTools → Application → Local Storage → localhost origin → `task4_accounts`. Records should contain `salt` and `passwordHash`, not a plaintext password.

## Security note
This is an educational client-side demo, not production authentication. SHA-256 is not designed for password storage resistance. Production apps should use server-side Argon2id, bcrypt or scrypt and server-managed HttpOnly, Secure, SameSite sessions. Browser storage is editable by users.

## Technologies
HTML5 · CSS3 · Vanilla JavaScript · Web Crypto API · Local Storage · Session Storage

