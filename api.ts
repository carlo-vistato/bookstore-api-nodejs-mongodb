import express from "express";
import bodyParser from "body-parser";
import { catalogoWebServices } from "./catalogo";
import cors from "cors"
import { userWebServices } from "./users";
import { areaRiservataWebServices, isAuthenticated } from "./area-riservata";

const app = express()
app.use(cors());
app.use(bodyParser.json());
app.use("/utenti",userWebServices);
app.use("/area-riservata",isAuthenticated,areaRiservataWebServices)


// Carico le web services dai file esterni in una rotta padre chiamata prodotti
app.use("/prodotti",catalogoWebServices);

app.listen(3000, () => {
  console.log('BOOKSTORE API pronto sulla porta 3000');
});