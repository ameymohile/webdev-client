# Kambaz Quizzes Design and User Guide

Kambaz Quizzes lets faculty create assessments and lets students take them and review their grades. It builds on the sign-in, dashboard, courses, and database work from the earlier Kambaz assignments. Each course has its own quiz list.

## Design

Next.js and React handle the quiz screens, with Tailwind CSS for styling and Zustand for shared course and enrollment state. The client calls a Node.js and Express API. The API uses the signed-in session to decide which quiz actions to allow and uses MongoDB to store quizzes and attempts.

- **Keep drafts private.** New quizzes start unpublished. Faculty can edit and preview them before publishing. The API removes the answer key from quiz data sent to students.
- **Grade on the server.** Preview and student submissions use the same grading rules. The server adds the points for correct responses. Fill-in-the-blank grading ignores case and spaces around the answer. Preview returns a score without saving an attempt.
- **Save attempts by quiz and student.** Each submission stores answers, a score, an attempt number, and a time. The server checks the availability dates, access code when set, and remaining attempts before saving. Students see their latest submission.
- **Share the quiz runner.** Faculty preview and student quiz-taking use the same timer, answer shuffling, and one-question-at-a-time controls.

The webcam setting shows a reminder during the quiz. Results mark each response right or wrong. The editor saves the Show Correct Answers setting, and the results screen shows the submitted answer and its grade.

## Faculty

1. Open **Sign up**, choose **Faculty**, and create an account. From **Dashboard**, create a course or open one you already created.
2. Open **Quizzes** in the course menu and click **+ Quiz**. In **Details**, enter the title and description and set the dates, time limit, and number of attempts.
3. Open **Questions** and click **New Question**. Edit the question to set its type, text, points, and correct answer. You can use multiple choice, true or false, or fill in the blank. Click **Update Question**, then **Save** to save the quiz.
4. From Quiz Details, click **Preview**. Submit answers to see the score and which questions you missed. Use **Edit Quiz** to return to the questions.
5. When the quiz is ready, use **Save and Publish** in the editor or the publish control in the quiz list. Use the list menu to unpublish or delete a quiz.

## Student

1. In a separate browser session, sign up as **Student**. Open **Dashboard → All Courses**, click **Enroll** on the course, and return to **My Courses**.
2. Open the course, choose **Quizzes**, and select a published quiz. Click **Start Quiz** when it is available. Enter the access code if asked.
3. Answer the questions and click **Submit Quiz**. A timed quiz submits automatically when time runs out.
4. Review your score and answers. A green check marks a correct answer, and a red X marks an incorrect answer. Reopen Quiz Details to see your latest score, answers, and submission time. Click **Take Again** if the quiz is open and you have attempts left.
