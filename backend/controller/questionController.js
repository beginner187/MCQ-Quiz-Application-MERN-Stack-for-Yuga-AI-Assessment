import questionModel from "../model/questionModel.js";

const addQuestions = async (req, res) => {
  try {
    const { text, options, correctOption, explanation } = req.body;
    const newQuestion = new questionModel({
      text,
      options,
      correctOption,
      explanation,
    });

    await newQuestion.save();
    res.json({ status: true, message: "question added" });
  } catch (err) {
    console.log(err);
    res.json({ status: false, message: "Error" });
  }
};

const listQuestions = async (req, res) => {
  try {
    const questions = await questionModel.find({});
    res.json({ status: true, data: questions });
  } catch (err) {
    console.log(err);
    res.json({ status: false, message: "Error" });
  }
};

export { addQuestions, listQuestions };
