import serverless from "serverless-http";
import { createApp } from "../../api/app.mjs";

const FUNCTION_PREFIX = "/.netlify/functions/api";

function normalizePath(path) {
  if (typeof path === "string" && path.startsWith(FUNCTION_PREFIX)) {
    return "/api" + path.slice(FUNCTION_PREFIX.length);
  }
  return path;
}

const handle = serverless(createApp());

export async function handler(event, context) {
  if (event) {
    if (typeof event.path === "string") event.path = normalizePath(event.path);
    if (typeof event.rawPath === "string") event.rawPath = normalizePath(event.rawPath);
    const httpPath = event.requestContext?.http?.path;
    if (typeof httpPath === "string") {
      event.requestContext.http.path = normalizePath(httpPath);
    }
  }
  return handle(event, context);
}
