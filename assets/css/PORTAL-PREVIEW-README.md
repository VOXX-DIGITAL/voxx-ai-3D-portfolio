# VOX NEXUS portal preview

- Open `portal.html` for customer sign-in/sign-up, project briefs, project status and messages.
- Open `admin.html` for the role-restricted project operations dashboard.
- Open `index.html` for the original portfolio with the Client portal link added.

The customer/admin pages require Supabase. Before signing in, replace the placeholders in `assets/supabase-config.js`, apply the SQL migration, and configure Auth redirect URLs as described in `README.md`. Until configured, the pages show a setup notice; they do not load demo projects.

The Google sign-in button also requires enabling Google OAuth in Supabase and configuring the Google OAuth client. The original AI chatbot additionally requires `GROQ_API_KEY` on the server.
