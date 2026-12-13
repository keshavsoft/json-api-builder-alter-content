import {Hono} from "hono";
import clinicsRoutes from "./clinics/end-points.js";
const app = new Hono();
app.route("/clinics", clinicsRoutes(input));
export default app;
