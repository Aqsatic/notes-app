const express = require("express");
const router = express.Router();
const axios = require("axios");

// Summarize note content
router.post("/summarize", async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Content is required" });
    }

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful assistant that summarizes text concisely.",
          },
          {
            role: "user",
            content: `Please provide a brief summary of the following text:\n\n${content}`,
          },
        ],
        max_tokens: 150,
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const summary = response.data.choices[0].message.content;
    res.json({ result: summary });
  } catch (error) {
    console.error("AI API Error:", error.response?.data || error.message);
    res.status(500).json({
      message: "Error calling AI API",
      error: error.response?.data?.error?.message || error.message,
    });
  }
});

// Improve writing
router.post("/improve", async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Content is required" });
    }

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful assistant that improves and refines written text while keeping the original meaning.",
          },
          {
            role: "user",
            content: `Please rewrite the following text to make it clearer and more professional:\n\n${content}`,
          },
        ],
        max_tokens: 500,
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const improvedText = response.data.choices[0].message.content;
    res.json({ result: improvedText });
  } catch (error) {
    console.error("AI API Error:", error.response?.data || error.message);
    res.status(500).json({
      message: "Error calling AI API",
      error: error.response?.data?.error?.message || error.message,
    });
  }
});

module.exports = router;
