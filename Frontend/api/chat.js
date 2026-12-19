import { env } from "node:process";
import { createChat } from "../server/chat.js";

export default createChat(env);
