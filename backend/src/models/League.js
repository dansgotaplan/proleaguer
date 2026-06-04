import mongoose from "mongoose";

const leagueSchema = new mongoose.Schema({
    name: {type: String, required: true},
    season: {type: String, required: true}
});

const League = mongoose.model("League", leagueSchema);
export default League;