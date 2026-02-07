import express, { Application, Request } from "express";
import { indexRoute } from "./routes";

const app: Application = express();

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use("/api/v1/", indexRoute)

app.get("/", (req: Request, res) => {
    res.send("Hello Healthcare BACKEND API");
})

export default app;