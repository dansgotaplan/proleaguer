import mongoose from "mongoose"

const matchSchema = new mongoose.Schema({
    homeTeam: {type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true},
    awayTeam: {type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true},
    homeScore: {type: Number, default: 0},
    awayScore: {type: Number, default: 0},
    status: {type: String, enum: ['Scheduled', 'Live', 'Finished'], default: "Scheduled"},
    matchday: {type: Number, required: true}, // Week 1, Week 2
    location: {type: String, required: true},

    season: {type: mongoose.Schema.Types.ObjectId, ref: "Season", required: true, index: true}
})

matchSchema.index({ season: 1, matchday: 1})

const Match = mongoose.model("Match", matchSchema)
export default Match