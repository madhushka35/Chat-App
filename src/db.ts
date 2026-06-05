import mysql from "mysql2";

const db = mysql.createConnection({
    host: "localhost",
    user: "root",   
    password: "200206Ma2024D@",
    database: "chat_app"
});

db.connect((err) => {
    if (!err) {
        console.log("Connected to Database")
    } else {
        console.error(err.message);
    }
});

export default db;