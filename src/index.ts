import express from 'express';
import user from "./routes/user";
import chat from "./routes/chat";

const app = express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello, World!");
});

app.use("/user",user);
app.use("/chat",chat);

app.listen(3000, () => {
    console.log("API Staterd...");
    console.log("API Url: http://localhost:3000");
}) 