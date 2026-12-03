import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
// lab 6 demos hit my express server directly
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;
const USERS_API = `${HTTP_SERVER}/api/users`;
export type Todo = {
  _id: string;
  title: string;
  completed: boolean;
  description?: string;
};
export type Lab6User = {
  _id: string;
  firstName: string;
  lastName: string;
  username: string;
  role: string;
  email?: string;
  loginId?: string;
};
export const fetchLab6Status = async () => {
  const { data } = await axios.get(`${HTTP_SERVER}/lab6/status`);
  return data;
};
export const fetchTodos = async (completed?: boolean) => {
  const url = completed === undefined ? TODOS_API : `${TODOS_API}?completed=${completed}`;
  const { data } = await axios.get(url);
  return data;
};
export const fetchTodoById = async (todoId: string) => {
  const { data } = await axios.get(`${TODOS_API}/${todoId}`);
  return data;
};
export const createTodo = async (todo: Partial<Todo>) => {
  const { data } = await axios.post(TODOS_API, todo);
  return data;
};
export const updateTodo = async (todoId: string, todo: Partial<Todo>) => {
  const { data } = await axios.put(`${TODOS_API}/${todoId}`, todo);
  return data;
};
export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
  return data;
};
export const findAllUsers = async () => {
  const { data } = await axios.get(USERS_API);
  return data;
};
export const findUsersByRole = async (role: string) => {
  const { data } = await axios.get(`${USERS_API}?role=${role}`);
  return data;
};
export const findUsersByPartialName = async (name: string) => {
  const { data } = await axios.get(`${USERS_API}?name=${encodeURIComponent(name)}`);
  return data;
};
export const findUserById = async (userId: string) => {
  const { data } = await axios.get(`${USERS_API}/${userId}`);
  return data;
};
export const createUser = async (user: Partial<Lab6User> & { password: string }) => {
  const { data } = await axios.post(USERS_API, user);
  return data;
};
export const updateUser = async (user: Lab6User) => {
  const { data } = await axios.put(`${USERS_API}/${user._id}`, user);
  return data;
};
export const deleteUser = async (userId: string) => {
  const { data } = await axios.delete(`${USERS_API}/${userId}`);
  return data;
};
