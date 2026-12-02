import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger";
import "dotenv/config";
import usersRouter from "./routes/users";
import { errorHandler } from "./middlewares/errorHandler";
import cors from "cors";

const app = express();

const port = Number(process.env.PORT) || 3002;

app.use(cors({
    origin: ['http://localhost:3000']
}));

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use("/users", cors(), usersRouter);
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});