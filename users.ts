/*
    Questo modulo gestisce autenticazione 
*/

import express from "express"
import { mongodb } from "./db";
import * as crypto from "crypto";
import jwt from "jsonwebtoken"
import { JWT_secret } from "./models/user.interface";

const router = express.Router()

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// funzione che presa una stringa in input restituisce lo SHA-1 in esadecimale (password cifrata)
const encrypt = (s: string) => {
    return crypto.createHash('sha1').update(s).digest('hex')
  }

// Registra un utente
// contiene email e password
router.post("/", async (req,res) =>{
  try{
    if (!emailRegex.test(req.body.email)) {
        res.status(400).send("Indirizzo non valido");
        return;
} 

    if(req.body.password.length <= 2){
        res.status(400).send("Password deve essere almeno 3 caratteri");
        return;
    }
    const utente = await mongodb.utenti.insertOne({
        email: req.body.email,
        password: encrypt(req.body.password),
        ruolo: "customer",
        creato_il: new Date()
    });
    res.send({
        created_user_id: utente.insertedId
    })

  } catch(e) {
    res.status(500).send("Impossibile registrare l'utente")
  }

});

// Login
router.post("/login", async(req,res) =>{
  try{
    // trova utente e restituisce intero document del database
    const utente = await mongodb.utenti.findOne({
      email: req.body.email,
      password: encrypt(req.body.password),
    });
    if(!utente){
      // non autorizzato
      res.status(401).send({errore: "Email o password errati"});

    } else {
      delete (utente as any).password;
      const token = jwt.sign(utente,JWT_secret,{expiresIn:"30m"});
      res.send({access_token:token})
    }
  } catch(e) {
    res.status(500).send("Impossibile eseguire l'accesso")
  }
})







export const userWebServices = router;