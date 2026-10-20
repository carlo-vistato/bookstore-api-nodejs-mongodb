import { MongoClient } from "mongodb";
import { Book } from "./models/book.interface";
import { User } from "./models/user.interface";


const client = new MongoClient("mongodb://localhost:27017");

const db = client.db("bookstore");
const catalogo = db.collection<Book>("catalogo");
const utenti = db.collection<User>("utenti");

// Esportazione di un oggetto che ha un campo per ogni collection che si vuole usare
export const mongodb = {
    catalogo:catalogo,
    utenti:utenti
};