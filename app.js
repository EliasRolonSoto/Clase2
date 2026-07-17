
/*Mi primer servidor con Express & node.js*/


import express from "express";

/* Levnto la aplicacion creando una instancia*/ 
const app = express();
const PORT = 8080

app.use(express.json());

/*Simulamos una base de datos*/
let users = [
    {id: 1, name: "Juan", age: 25},
    {id: 2, name: "Maria", age: 30},
    {id: 3, name: "Pedro", age: 35},
]

app.get("/", (req, res) => {
    res.send("Este es el index de mi servidor con Express & node.js");
})

app.get("/users", (req, res) => {
    res.status(200).json(users);
})

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
})

app.get("/user/:id", (req, res) => {
    const { id } = req.params;
    const user = users.find(user => user.id === parseInt(id));
    if (!user) {
        res.status(404).json({ message: "Usuario no encontrado" });
    } else {
        res.status(200).json(user);
    }
});

app.post("/user", (req, res) => {
    const { name, age } = req.body;
    if (!name || !age) {
        res.status(400).json({ message: "Nombre y edad son requeridos" });
    } else {
        const newUser = {
           id: users.length + 1,
                name,
                age
        };
        users.push(newUser);
        res.status(201).json(newUser);
    }
});

app.delete("/user/:id", (req, res) => {
    const { id } = req.params;
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) {
        res.status(404).json({ message: "Usuario no encontrado" });
    } else {
        users.splice(userIndex, 1);
        res.status(200).json({ message: `Usuario eliminado -> id: ${id}` });
    }
});