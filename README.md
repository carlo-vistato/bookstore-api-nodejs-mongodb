# Bookstore REST API — Node.js, TypeScript & MongoDB

Backend RESTful in **Node.js**, **TypeScript** ed **Express** con database **MongoDB**, per la gestione di un catalogo libri, ricerca multi-filtro e area riservata protetta tramite **JWT**.

---

## Stack

* **Backend:** Node.js, TypeScript, Express.js.
* **Database:** MongoDB (driver nativo `mongodb`, database `bookstore`, collezioni `catalogo` e `utenti`).
* **Sicurezza e Validazione:** Autenticazione **JWT** (`Bearer`), cifratura password e validazione DTO (`class-validator`).

---

## Funzionalità Principali

* **Catalogo (`/prodotti`):** Paginazione, conteggio libri per categoria e ricerca avanzata multi-filtro (titolo, autore, categoria, anno, prezzo, promozioni).
* **Utenti (`/utenti`):** Registrazione con validazione email/cifratura password e login con rilascio JWT.
* **Area Riservata (`/area-riservata`):** Lettura e aggiornamento dell'indirizzo di spedizione.

---

## Endpoint REST

| Metodo | Endpoint | Accesso | Descrizione |
| :--- | :--- | :--- | :--- |
| `POST` | `/utenti` | Pubblico | Registrazione nuovo utente (`customer`) |
| `POST` | `/utenti/login` | Pubblico | Login utente e rilascio token JWT |
| `GET` | `/prodotti?page={n}` | Pubblico | Elenco paginato dei libri a catalogo |
| `GET` | `/prodotti/search` | Pubblico | Ricerca avanzata multi-filtro |
| `GET` | `/prodotti/categories` | Pubblico | Elenco categorie con numero di libri |
| `GET` | `/area-riservata/shipping-address` | JWT | Recupera l'indirizzo di spedizione dell'utente |
| `PUT` | `/area-riservata/shipping-address` | JWT | Valida e aggiorna l'indirizzo di spedizione |

---

## Struttura del Progetto

```text
bookstore-api-nodejs-mongodb/
├── models/
│   ├── book.interface.ts         # Interfacce Book - Category - Publisher
│   ├── shipping-address.dto.ts   # DTO validazione indirizzo di spedizione
│   └── user.interface.ts         # Interfaccia User e configurazione JWT
├── api.ts                        # Entry point Express e routing principale
├── area-riservata.ts             # Middleware JWT e rotte area riservata
├── catalogo.ts                   # Catalogo, paginazione e ricerca avanzata
├── users.ts                      # Registrazione e login utenti
└── db.ts                         # Connessione MongoDB