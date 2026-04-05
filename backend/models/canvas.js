import mongoose from "mongoose";

const CanvasSchema = new mongoose.Schema({

  canvasId: {
    type: String,
    required: true,unique: true
  },

  name: {
    type: String,
    required: true
  },

  password: {
    type: String,
    required: true
  },

  drawings: {
    type: Array,
    default: []
  },

  createdAt: {
    type: Date,
    default: Date.now
  },
  userId:{
    type:String,
    required: true
  }
});

export default mongoose.model("Canvas", CanvasSchema);