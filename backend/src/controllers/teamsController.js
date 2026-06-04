import Team from "../models/Team.js"

export async function getAllTeams (_, res) {
    try {
        const teams = await Team.find()
        res.status(200).json(teams)
    } catch (error) {
        console.error("Failed getAllTeams controller call.", error)
        res.status(500).json({message: "Internal server error. Try again later."})
    }
}

export async function createTeam(req, res) {
    try {
        const {name, shortName} = req.body
        const team = new Team({name, shortName})
        const savedTeam = await team.save()
        res.status(201).json(savedTeam)
    } catch (error) {
        console.error("Failed createTeam controller call.", error)
        res.status(500).json({message: "Internal server error. Try again later."})
    }
};