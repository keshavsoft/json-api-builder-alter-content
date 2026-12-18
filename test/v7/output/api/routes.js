import {Hono} from "hono";
import v1Routes from "./v1/routes.js";
export default function routes(input = {}) {
  const routes = new Hono();
  app.route("/v1", v1Routes(input));
  return routes;
}
