import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
    name: {type: String, required: true},
    shortName: {type: String, required: true},
    homeGrounds: {type: String, required: true}
})

const Team = mongoose.model("Team", teamSchema);
export default Team;