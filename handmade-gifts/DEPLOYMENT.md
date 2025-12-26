# Deployment and Database Setup Guide

This guide provides instructions on how to deploy your Next.js e-commerce application and set up the PostgreSQL database.

## 1. Database Setup

We are using a cloud-hosted PostgreSQL database from Neon. You have already provided the connection string during development. If you need to create a new database, you can follow these steps:

1.  **Create a Neon Account**: Go to [Neon](https://neon.tech/) and create a free account.
2.  **Create a New Project**: Follow the instructions to create a new project and a PostgreSQL database.
3.  **Get the Connection String**: Once the database is created, you will find the connection string in your Neon dashboard. It will look like this:
    ```
    postgresql://USER:PASSWORD@HOST:PORT/DATABASE
    ```

## 2. Application Deployment

We recommend deploying your application to [Vercel](https://vercel.com/), the creators of Next.js. Vercel offers a seamless deployment experience for Next.js applications.

### Step 1: Push Your Code to a Git Repository

1.  **Initialize a Git Repository**: If you haven't already, initialize a Git repository in your project's root directory:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  **Create a GitHub Repository**: Go to [GitHub](https://github.com/) and create a new repository.
3.  **Push Your Code**: Follow the instructions on GitHub to push your local repository to the remote repository.

### Step 2: Deploy to Vercel

1.  **Create a Vercel Account**: Sign up for a free account on [Vercel](https://vercel.com/).
2.  **Import Your Project**: From your Vercel dashboard, click on "Add New..." and select "Project".
3.  **Connect Your Git Repository**: Connect your GitHub account and select the repository you just created.
4.  **Configure Your Project**: Vercel will automatically detect that you are deploying a Next.js application. You will need to configure the environment variables.

### Step 3: Configure Environment Variables

In your Vercel project settings, go to the "Environment Variables" section and add the following variables:

*   `DATABASE_URL`: The connection string for your PostgreSQL database from Neon.
*   `GOOGLE_CLIENT_ID`: Your Google OAuth client ID.
*   `GOOGLE_CLIENT_SECRET`: Your Google OAuth client secret.
*   `NEXTAUTH_SECRET`: A strong, randomly generated secret for NextAuth.js. You can generate one using the following command in your terminal:
    ```bash
    openssl rand -base64 32
    ```

### Step 4: Run Database Migrations

After your first deployment, you will need to run the Prisma migrations to set up the database schema on your production database. You can do this by running the following command in your local terminal, pointed at your production database:

1.  **Update your local `.env` file** with the production database URL (if it's different).
2.  **Run the migration**:
    ```bash
    npx prisma migrate deploy
    ```

Alternatively, you can configure a build command in your `package.json` to run the migration during the Vercel build process:

```json
"scripts": {
  "build": "prisma migrate deploy && next build"
}
```

This will ensure that your database schema is always up-to-date with your application code.

That's it! Your e-commerce website should now be live and ready to use.
