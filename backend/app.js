import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.static("dist"));

// app.get("/", (req, res) => {
//    res.send("Hello World From Express");
// });

app.get("/api/jokes", (req, res) => {
   const jokes = [
      {
         id:1,
         tiltle:"Joke 1",
         description:"Description 1"
      },
      {
         id:2,
         title:"Joke 2",
         description:"Description 2"
      },
      {
         id:3,
         title:"Joke 3",
         description:"Description 3"
      },
      {
         id:4,
         title:"Joke 4",
         description:"Description 4"
      },
      {
         id:5,
         title:"Joke 5",
         description:"Description 5"
      }

   ]
  res.send(jokes);
})

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`);
});