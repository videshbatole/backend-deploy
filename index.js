import express from "express";

const PORT = 8000;
const app = express();

app.get("/", (req, res) => {
  return res.status(200).json({ Success: true, msg: "Hare  Krishna" });
});

app.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    status: "UP",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server is  running on port : ${PORT}`);
});
