import express from "express";
import {getAllLeagues, createLeague} from "../controllers/leaguesController.js";

const router = express.Router();

router.get("/", getAllLeagues);
router.post("/", createLeague);

export default router;