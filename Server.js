import app from "./Src/App.js";
import connectDB from "./Src/Config/database.js";

connectDB();
app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
    
})