// crée (ou réinitialise) le compte de démonstration affiché sur la page de connexion
// usage, depuis le dossier backend : npm run create-demo   (MONGO_URI doit être défini dans .env)
require("dotenv").config();
const { MongoClient } = require("mongodb");
const bcrypt = require("bcrypt");

const DEMO_LOGIN = "demo";
const DEMO_PASSWORD = "demo";

async function main() {
    if (!process.env.MONGO_URI) {
        console.error("MONGO_URI n'est pas défini (fichier backend/.env)");
        process.exit(1);
    }

    const client = new MongoClient(process.env.MONGO_URI);
    try {
        await client.connect();
        const users = client.db("main").collection("User");

        // admin pour pouvoir visiter le forum privé et la gestion des utilisateurs ;
        // isDemo bloque côté serveur les actions sur les comptes (voir middleware/blockDemo.js)
        const result = await users.updateOne(
            { login: DEMO_LOGIN },
            {
                $set: {
                    password: await bcrypt.hash(DEMO_PASSWORD, 10),
                    isMember: true,
                    isAdmin: true,
                    isDemo: true
                },
                $setOnInsert: {
                    login: DEMO_LOGIN,
                    firstName: "Demo",
                    lastName: "Visitor",
                    avatarUrl: ""
                }
            },
            { upsert: true }
        );

        console.log(result.upsertedCount
            ? `Compte de démo créé : ${DEMO_LOGIN} / ${DEMO_PASSWORD}`
            : `Compte de démo mis à jour : ${DEMO_LOGIN} / ${DEMO_PASSWORD}`);
    } finally {
        await client.close();
    }
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
