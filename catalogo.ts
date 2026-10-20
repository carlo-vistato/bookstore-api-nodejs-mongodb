/**
 * Definizione degli endpoint REST per la gestione del catalogo libri,
 * incluse paginazione, ricerca multi-filtro e aggregazione per categorie.
 */

import express from "express";
import { mongodb } from "./db";
import { Category } from "./models/book.interface";

const router = express.Router();

// Elenco paginato dei libri a catalogo con proiezione dei campi principali e ordinamento alfabetico
router.get("/", async (req, res) => {
    try {
        const page = req.query.page || 1;
        const limitPerPage = 2;
        const libri = await mongodb.catalogo
            .find(
                {},
                {
                    projection: {
                        title: 1,
                        author: 1,
                        price: 1,
                        image: 1,
                        on_sale: 1,
                        publisher: 1,
                        ean: 1,
                    },
                    limit: limitPerPage,
                    skip: limitPerPage * (Number(page) - 1),
                    sort: [["title", "asc"]],
                }
            )
            .toArray();

        res.send({
            books: libri,
            count: await mongodb.catalogo.countDocuments(),
        });
    } catch (e) {
        console.error(e);
        res.status(500).send({
            errore: "Impossibile recuperare l'elenco dei libri",
        });
    }
});

// Ricerca avanzata multi-filtro (title, author, category_id, on_sale, year, price_from, price_to)
router.get("/search", async (req, res) => {
    try {
        const { title, author, category_id, on_sale, year, price_from, price_to } = req.query;
        const filtro: any = {};

        // Ricerca parziale case-insensitive su titolo e autore
        if (title) {
            filtro.title = { $regex: title, $options: "i" };
        }

        if (author) {
            filtro.author = { $regex: author, $options: "i" };
        }

        // Filtro su proprietà nidificata category.id
        if (category_id) {
            filtro["category.id"] = Number(category_id);
        }

        if (on_sale !== undefined) {
            filtro.on_sale = on_sale === "true";
        }

        if (year) {
            filtro.year = Number(year);
        }

        // Filtro per fascia di prezzo
        if (price_from || price_to) {
            filtro.price = {};
            if (price_from) {
                filtro.price.$gte = Number(price_from);
            }
            if (price_to) {
                filtro.price.$lte = Number(price_to);
            }
        }

        const libriTrovati = await mongodb.catalogo
            .find(filtro, {
                projection: {
                    title: 1,
                    author: 1,
                    price: 1,
                    image: 1,
                    on_sale: 1,
                    year: 1,
                    category: 1,
                },
            })
            .sort({ title: 1 })
            .toArray();

        res.send({
            queryRicevute: req.query,
            totalFound: libriTrovati.length,
            books: libriTrovati,
        });
    } catch (e) {
        console.error(e);
        res.status(500).send({
            errore: "Impossibile completare la ricerca avanzata",
        });
    }
});

// Elenco categorie distinte ordinato alfabeticamente con conteggio dei volumi associati
router.get("/categories", async (req, res) => {
    try {
        const categories = await mongodb.catalogo.distinct("category");
        const r: { category: Category; n_books: number }[] = [];

        for (const c of categories) {
            r.push({
                category: c,
                n_books: await mongodb.catalogo.countDocuments({ "category.id": c.id }),
            });
        }

        res.send(r.sort((a, b) => a.category.name.localeCompare(b.category.name)));
    } catch (e) {
        console.error(e);
        res.status(500).send({
            errore: "Impossibile recuperare le categorie",
        });
    }
});

export const catalogoWebServices = router;