import mongoose from "mongoose";

const standingSchema = new mongoose.Schema({
    team: {type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true},
    season: {type: mongoose.Schema.Types.ObjectId, ref: "Season", required: true, index: true},

    matchesPlayed: {type: Number, default: 0},
    matchesWon: {type: Number, default: 0},
    matchesDrawn: {type: Number, default: 0},
    matchesLost: {type: Number, default: 0},
    goalsFor: {type: Number, default: 0},
    goalsAgainst: {type: Number, default: 0},
    goalDifference: {type: Number, default: 0},
    points: {type: Number, default: 0, index: true}
},
{timestamps: true})

const Standing = mongoose.model("Standing", standingSchema)
export default Standing