import mongoose from "mongoose";

const personaSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  instructions: { type: String, required: true, trim: true },
});

const Persona = mongoose.model("Persona", personaSchema);
export default Persona;
