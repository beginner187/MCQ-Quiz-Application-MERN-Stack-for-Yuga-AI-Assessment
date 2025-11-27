import express from "express";
import {
  addQuestions,
  listQuestions,
} from "../controller/questionController.js";

const questionRouter = express.Router();

questionRouter.post("/add-ques", addQuestions);
questionRouter.get("/list-ques", listQuestions);

export default questionRouter;
