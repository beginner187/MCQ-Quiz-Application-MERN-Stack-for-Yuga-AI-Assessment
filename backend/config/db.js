import mongoose from "mongoose";

export const connectDB = async () => {
  //mongodb+srv://kumarramesh13079_db_user:bj1uEXIykLkQHYSk@cluster2.lfhmklv.mongodb.net/quiz
  await mongoose
    .connect("mongodb://127.0.0.1:27017/quiz")
    .then(() => console.log("db connected successfully"));
};
