import { rest } from "msw";

import terminal from "./terminal.json";
import terminals from "./terminals.json";

export const handlers = [
  rest.get(/\/terminals/, (_req, res, ctx) => {
    return res(ctx.status(200), ctx.json(terminals));
  }),
  rest.get(/\/terminals/, (_req, res, ctx) => {
    return res(ctx.status(200), ctx.json(terminal));
  }),
  rest.get("http://localhost:5000/socket.io/", (_req, res, ctx) => {
    return res(ctx.status(200));
  }),
  rest.get("http://localhost:3000/socket.io/", (_req, res, ctx) => {
    return res(ctx.status(200));
  }),
];

export const errorHandlers = [
  rest.get(/\/terminals/, (_req, res, ctx) => {
    return res(ctx.status(502));
  }),
  rest.get(/\/terminals/, (_req, res, ctx) => {
    return res(ctx.status(502));
  }),
];
