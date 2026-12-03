import "@/app/labs/lab2/tailwind/utilities.css";
import ConnectionStatus from "./Connection";
import Lab6Todos from "./Todos";
import Lab6Users from "./Users";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Lab6() {
  return (
    <div id="wd-lab6">
      <h2>Lab 6</h2>
      <p>
        Programming MongoDB with Mongoose. These demos talk to my Express server, which keeps
        the todos and users in MongoDB Atlas.
      </p>
      <ul>
        <li>
          <a id="wd-lab6-status-link" href={`${HTTP_SERVER}/lab6/status`}>
            Connection status
          </a>
        </li>
        <li>
          <a id="wd-lab6-todos-link" href={`${HTTP_SERVER}/lab6/todos`}>
            Todos
          </a>
        </li>
        <li>
          <a id="wd-lab6-users-link" href={`${HTTP_SERVER}/api/users`}>
            Users
          </a>
        </li>
      </ul>
      <hr />
      <ConnectionStatus />
      <Lab6Todos />
      <Lab6Users />
    </div>
  );
}
