import League from "../models/League.js"

export async function getAllLeagues (_, res) {
    try {
        const leagues = await League.find()
        res.status(200).json(leagues)
    } catch (error) {
        console.error("Failed getAllLeagues controller call.", error)
        res.status(500).json({message: "Internal server error. Try again later."})
    }
}

export async function createLeague(req, res) {
    try {
        const {name, season} = req.body
        const league = new League({name, season})
        const savedLeague = await league.save()
        res.status(201).json(savedLeague)
    } catch (error) {
        console.error("Failed createLeague controller call.", error)
        res.status(500).json({message: "Internal server error. Try again later."})
    }
};