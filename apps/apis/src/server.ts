import express from "express"
import helmet from "helmet"
import cors from "cors"
import morgan from "morgan"

const app = express()

/* app default middlewares */
app.use(morgan("dev"))
app.use(helmet())
app.use(cors())
app.use(express.json())

app.use()

export default app
