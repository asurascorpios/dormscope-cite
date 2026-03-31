# DormScope Full-Stack Starter

This version is a **realer** starter than the first one.

It includes:
- landing page
- search page
- school page
- hall detail page
- admin page
- review submission form
- Supabase-ready database layer
- SQL schema for your database

## What is already real

- The site is deployable on Vercel.
- The pages are real Next.js pages.
- If Supabase is connected, the admin page can save schools and halls.
- If Supabase is connected, review forms can save reviews into the database.

## What is still simplified

- Admin is protected by one shared secret for now, not full user accounts.
- No student login yet.
- No image uploads yet.
- Floor plans are stored as text/JSON for now.

---

# Part 1: Upload it to GitHub and Vercel

You already know the basic flow now:

1. unzip the folder
2. upload the unzipped contents to GitHub
3. import the GitHub repo into Vercel
4. deploy

That puts the website online.

---

# Part 2: Make the database work

You need a free **Supabase** account.

## Step A: Create a Supabase project

1. Go to Supabase.
2. Make an account.
3. Click **New project**.
4. Give it a name like `dormscope`.
5. Wait for it to finish.

## Step B: Run the SQL schema

1. In Supabase, open your project.
2. Click **SQL Editor**.
3. Create a new query.
4. Open the file `supabase/schema.sql` from this project.
5. Copy all of it.
6. Paste it into Supabase.
7. Click **Run**.

That creates the `schools`, `halls`, and `reviews` tables.

## Step C: Copy your Supabase keys

In Supabase, go to:

**Project Settings → API**

You need these three values:

- Project URL
- anon public key
- service role key

## Step D: Add environment variables in Vercel

In Vercel:

1. Open your project.
2. Go to **Settings**.
3. Go to **Environment Variables**.
4. Add these four variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_SECRET`

Use the values from Supabase for the first three.
For `ADMIN_SECRET`, make up your own password.

Example:

- `ADMIN_SECRET = my-super-secret-admin-password`

## Step E: Redeploy

After adding the variables:

1. go to **Deployments** in Vercel
2. redeploy the latest deployment

Now the website can talk to Supabase.

---

# Part 3: Add data

After Supabase is connected:

1. open your live website
2. go to `/admin`
3. use the forms
4. type your `ADMIN_SECRET`
5. add a school
6. add a hall

Now the data should show up on the live site.

---

# Part 4: Student reviews

On each hall page, students can submit a review.
That review goes into the `reviews` table.
The SQL trigger updates the hall's rating and review count.

---

# Part 5: Next upgrades

The next good upgrades are:

1. Supabase Auth for real login
2. separate admin login
3. image uploads with Supabase Storage
4. real floor plan files
5. moderation for reviews

---

# Local development

If you do want to run it on your computer:

```bash
npm install
npm run dev
```

Then open:

```bash
http://localhost:3000
```
