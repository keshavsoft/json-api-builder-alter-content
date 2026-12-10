import {Hono} from "hono";
import clinicsRoutes from "./clinics/routes.js";
const app = new Hono();
app.route("/clinics", clinicsRoutes);
export default app;
