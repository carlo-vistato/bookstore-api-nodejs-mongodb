import express from "express"
import { mongodb } from "./db";
import { Request,Response,NextFunction } from "express";
import jwt from "jsonwebtoken"
import { JWT_secret } from "./models/user.interface";
import { plainToClass } from "class-transformer";
import { Shipping_address_DTO } from "./models/shipping-address.dto";
import { validateOrReject } from "class-validator";
import { ObjectId, ReturnDocument } from "mongodb";

const router = express.Router();

// MiddleWare chiamato isAuthenticated
export const isAuthenticated = (req: Request,res: Response, next: NextFunction) =>{
    // 1. Verificare che sia presente un HTTP header "Authorization"
    // 2. Verificare che al suo interno ci sia Bearer jwt_token
const authHeader = req.header("Authorization");
if(!authHeader || !authHeader.startsWith("Bearer ")){
    res.status(401).send({ errore: "Token JWT non presente"})
    return;
}
const token = authHeader.split(" ")[1];
    // 3. Che il token sia valido e non scaduto
    // salviamo il payload dentro req.user
    // jwt. verify mi restituisce il payload
(req as any).user = jwt.verify(token, JWT_secret);
    next();
}

// Protezione di  tutte le rotte da questo punto in poi
router.use(isAuthenticated);

// Modifica / Aggiunta dell'indirizzo di spedizione
router.put("/shipping-address",async (req,res) => {
    try{
        // trasformo il req.body in uno Shipping_address_DTO
        const dto = plainToClass(Shipping_address_DTO,req.body);
        // se ci sono errori di validazione va in catch
        await validateOrReject(dto);
    } catch(e) {
        console.error(e);
        res.status(400).send(e);
        return;
    }
    const userId= (req as any).user._id

    try{
        const risultato = await mongodb.utenti.findOneAndUpdate(
            {_id: new ObjectId(userId)},
            {$set : {shippingAddress : req.body}},
            {projection: {password: 0}, returnDocument: 'after'},
        );
        res.send(risultato);

    } catch{
        res.status(500).send({errore:"Aggiornamento fallito"})
    }
})

router.get("/shipping-address", async(req,res)=> {
    try{
        const shipping_address = await mongodb.utenti.findOne(
            {_id: new ObjectId((req as any).user._id)},
            {projection: {shippingAddress: 1, _id:0}}
        );
        if(!shipping_address){
            res.status(400).send({errore: "Non presente"})
        }
        res.send(shipping_address)

    } catch {
        res.status(500).send({errore:"Impossibile recuperare lo shipping adddress dell utente" +(req as any).user._id})
    }
})



export const areaRiservataWebServices = router;