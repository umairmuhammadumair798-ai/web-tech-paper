# Setup and deployment steps

Menu names on these websites may differ slightly.

## 1. MongoDB Atlas (database)
1. Sign up at mongodb.com/atlas and create a free cluster.
2. Database Access: add a database user with a password.
3. Network Access: allow 0.0.0.0/0 (needed because Render's address changes).
4. Connect > Drivers: copy the connection string. Put your password in it and add `/library` before the `?`.

## 2. Run on your computer
Follow README.md. Add a few books, restart the backend and check they are still there.

## 3. Git and GitHub
The task asks for at least 5 meaningful commits made as you work. Start now:

    git init
    git add .gitignore README.md
    git commit -m "Add README and gitignore"
    git status        (check that no .env or node_modules appears)

Then commit each real step when you have run and understood it, for example the backend
after testing it, the frontend after trying it, and each change you make yourself.
Finally create an empty repository on GitHub and run the "push an existing repository"
commands it shows.

## 4. Backend on Render
New > Web Service > choose your repository.
- Root Directory: backend
- Build Command: npm install
- Start Command: npm start
- Environment variables: MONGODB_URI, and CLIENT_URL (set after step 5)

## 5. Frontend on Vercel
Add New > Project > import the same repository.
- Root Directory: frontend
- Environment variable: VITE_API_URL = your Render address, no slash at the end

Then in Render set CLIENT_URL to your Vercel address and redeploy.
A free Render service sleeps when idle, so the first request can take about a minute.

## 6. Postman screenshots
Import docs/library.postman_collection.json. Set the variable `baseUrl` to your live API
address. Run the requests from top to bottom; "Create book" saves the id for the others.
