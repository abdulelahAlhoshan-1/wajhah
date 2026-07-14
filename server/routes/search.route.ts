import { Router } from "express"
import { handleSearch } from "../controllers/search.controller"

export const searchRouter = Router()

searchRouter.post("/", handleSearch)
