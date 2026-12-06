# Kambaz Quizzes Frontend

Kambaz Quizzes is our CS 5610 final project. It adds quizzes to the Kambaz app from the earlier assignments. Faculty can create, preview, and publish course quizzes. Students can enroll in courses, take quizzes, and review their latest results.

- [Vercel deployment for the project branch](https://vercel.com/ameys-projects-cdba8893/webdev-client/8z5xvF5vi9FJXqrDXdYXUq8uUvFR)
- [Backend repository and setup](https://github.com/ameymohile/webdev-server/tree/project)
- [Project backend deployment placeholder](https://webdev-server-ch6-ksvm.onrender.com)
- [Design and user guide](DESIGN-AND-USER-GUIDE.md)

## Run locally

1. Use the `project` branch in both repos. Start MongoDB and the Express server using the backend README.
2. Create `.env.local` in this repo with the following setting.

   ```dotenv
   NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000
   ```

3. Install dependencies and start the client.

   ```sh
   npm ci
   npm run dev
   ```

4. Open [localhost on port 3000](http://localhost:3000). Sign up as Faculty to create a course and quiz. Use a separate browser session to sign up as Student and take it.

## Deployment

Set `NEXT_PUBLIC_HTTP_SERVER` in Vercel to the public API URL for the backend `project` branch. Set `CLIENT_URL` on the API to the exact HTTPS frontend origin used for the demo so browser requests can include the session cookie. Redeploy after changing these settings.

The app uses Next.js, React, Tailwind CSS, and Zustand. The earlier lab demos are available at `/labs`.
