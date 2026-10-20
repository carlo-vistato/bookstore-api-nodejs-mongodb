export interface User {
    email: string,
    password: string,
    ruolo: "admin" | "customer",
    creato_il: Date
}


export const JWT_secret= "xxxxxxxx10"