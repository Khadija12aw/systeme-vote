const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "vote_db"
});

db.connect((err) => {
    if(err){
        console.log(err);
    }else{
        console.log("Base connectée");
    }
});

app.get("/api/candidats", (req, res) => {

    const sql = "SELECT * FROM candidats";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });

});
app.post("/api/vote", (req, res) => {

    const { etudiantId, candidatId } = req.body;

    const verifier =
        "SELECT * FROM votes WHERE etudiant_id=?";

    db.query(
        verifier,
        [etudiantId],
        (err, result) => {

            if (result.length > 0) {

                return res.status(400).json({
                    message: "Vous avez déjà voté"
                });

            }

            const sql =
                "INSERT INTO votes(etudiant_id,candidat_id) VALUES(?,?)";

            db.query(
                sql,
                [etudiantId, candidatId],
                (err) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    res.json({
                        message: "Vote enregistré avec succès"
                    });

                }
            );

        }
    );

});
app.get("/api/resultats", (req, res) => {

    const sql = `
        SELECT
            candidats.nom,
            COUNT(votes.id) AS total
        FROM candidats
        LEFT JOIN votes
        ON candidats.id = votes.candidat_id
        GROUP BY candidats.id
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});
app.listen(3000, () =>{
    console.log("Serveur demarrer sur le port 3000");
});