import {Hono} from "hono";
import receiptsRoutes from "./receipts/end-points.js";
export default function routes(input = {}) {
  const routes = new Hono();
  app.route("/receipts", receiptsRoutes(input));
  return routes;
}
