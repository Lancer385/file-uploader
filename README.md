# file-uploader

A storage app where you can CRUD folders and upload files.

## Tech Stack

- **Node.js**
- **Express**
- **EJS**
- **PostgreSQL**
- **Prisma ORM**

## How to Run Locally

### Dependencies
- dotenv
- EJS
- Express
- express-session
- express-validator
- pg
- date-fns
- passport.js
- passport-local
- bcryptjs
- connect-pg-simple
- prisma v7
- File-type
- Multer
- supabase

### Installation

1. Clone the repository

   ```bash
   git clone git@github.com:Lancer385/file-uploader.git
   cd file-uploader
   ```

2. Install dependencies

   ```bash
   npm install
   ```
3. Enviroment Variables

    You need to provide these enviroment variables before running:
    - CONNECTION_STRING: your database connection
    - SESSION_SECRET: the Secret provided for the session before it's establish
    - SUPABASE_URL & SUPABASE_SECRET_KEY: Provided by Supbase when you create your project
    - BUCKET: this is the name of the created Supabase bucket. it's not really a secret, you can edit supabase.js with the name directly instead.

4. Set up the database & Storage

   You need to create a local database first or host one through a provider (e.g Neon).
   Since this is project is using Supabase library, you need to set up storage through their dashboard.

5. Start the server
   ```bash
   node app.js
   ```

