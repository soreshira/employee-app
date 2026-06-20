import { Hono } from "hono";
import { login } from "../controllers/auth.js";
import { register } from "../controllers/register.js";

const auth = new Hono();

auth.post("/login", login);
auth.post("/register", register);

export default auth;
