import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
  correctOption: {
    type: Number,
    required: true,
  },
  explanation: {
    type: String,
    required: true,
  },
});

const questionModel = mongoose.model("question", questionSchema);

export default questionModel;
