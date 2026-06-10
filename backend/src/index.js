import dotenv from "dotenv";
import ConnectDB from "./config/database.js";
import app from "./app.js";
dotenv.config({
    path: "./.env"
});

const startServer = async () => {
    try{
        await ConnectDB();
        app.on("error", (error) => {
            console.error("Server error:", error);
        });
        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });

    }
    catch(error){
        console.error("Error starting the server:", error);
        process.exit(1); // Exit the process with failure
    }

}

startServer();