import express from "express";
import {getAllTeams, createTeam} from "../controllers/teamsController.js"

const router = express.Router()

router.get("/", getAllTeams)
router.post("/", createTeam)

export default router