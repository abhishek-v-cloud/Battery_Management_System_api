const express = require("express");
const dotenv = require("dotenv");
const batteryRoutes = require("./routes/batteryRoutes");

dotenv.config();
const app = express();

app.use(express.json());

app.use("/api", batteryRoutes);
app.use(function(req,res){
    res.status(404).json({
        status:"failure",
        message:"404 Page Not Found"
    })
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
