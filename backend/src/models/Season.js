import mongoose from "mongoose";

const seasonSchema = new mongoose.Schema({
    year: {type: String, required: True},
    league: {type: mongoose.Schema.Types.ObjectId, ref: "League"},
    status: {type: String, enum: ["Scheduled", "Live", "Finished"], default: "Scheduled"},
    teams: [{type: mongoose.Schema.Types.ObjectId, ref: "Series"}]
})

const Season = mongoose.model("Season", seasonSchema)
export default Season