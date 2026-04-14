const express = require("express");

const { listUsers, createUsers, deleteUsers } = require("../database/users");

const router = express.Router();

// curl -X GET http://localhost:3003/users
router.get("/", async function (_req, res) {
  const users = await listUsers();
  res.status(200).json(users);
});

// curl -X POST http://localhost:3003/users -H "Content-Type: application/json" -d "{\"name\": \"Maria\", \"email\": \"maria@example.com\"}"
router.post("/", async function (req, res) {
    const { name, email } = req.body;
  const user = await createUsers(name, email);
  res.status(201).json(user);
});

// http://localhost:3003/users/2
// curl -X DELETE http://localhost:3003/users/3
router.delete("/:id", async function (req, res) {
    const { id } = req.params;
    const user = await deleteUsers(id);
    if(user.message){
        return res.status(404).json(user);
    } else {
    res.status(200).json(user);
    }
});


module.exports = router;
