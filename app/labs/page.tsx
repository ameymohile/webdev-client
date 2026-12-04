import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h3>Amey Kedar Mohile</h3>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4">Lab 4: Events, State and Stores</Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5: HTTP Servers</Link>
        </li>
        <li>
          <Link href="/labs/lab6">Lab 6: MongoDB</Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
      <a href="https://github.com/ameymohile/webdev-client" id="wd-github">
        My GitHub repo
      </a>
      <br />
      <a href="https://github.com/ameymohile/webdev-server" id="wd-github-server">
        My Node server repo
      </a>
      <br />
      <a href="https://webdev-server-ch6-ksvm.onrender.com" id="wd-server-root">
        My Node server on Render
      </a>
    </div>
  );
}
