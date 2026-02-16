import express from "express";

import cors from "cors";

const app = express();
const port = 4000;
app.use(express.json());
app.use(cors(
    {
        origin: ["http://localhost:5173",
            "http://localhost:5174",
            "http://localhost:3000",
            // add production url

        ],
        credentials: true,
    }
));

// api route 
app.get("/hello", (req, res) => {
    res.json({ message: "Hello , I Am here..." });
});

app.listen(port, "0.0.0.0" ,  () => console.log(`server is running ${port}`));

