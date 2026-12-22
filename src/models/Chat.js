import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  persona: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  name: { type: String, required: true, trim: true },
  messages: [],
});

const Chat = mongoose.model("Persona", chatSchema);
export default Chat;
