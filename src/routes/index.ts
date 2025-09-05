import express, { Router } from "express";
import { readFile, writeFile } from "fs/promises";
import { createContact, deleteContact, getContacts } from "../services/contact.js";

const dataSorce: string = './data/list.txt';
const router: Router = express.Router();

router.post('/contato', async (req, res) => {
    const {name} = req.body;
    if(!name || name.length < 2){
        return res.json({error: 'O nome precisa de ter ao menos 2 caracteres'});
    }
    await createContact(name)
    res.status(201).json({contato: name})
});

router.get('/contatos', async (req, res) =>{
    let list = await getContacts()
    res.json({contatos: list});
})

router.delete('/contato', async (req, res) => {
    const {name} = req.query;

    if(!name) {
        return res.json({error: "Mande um nome para escrusão"})
    }

    await deleteContact(name as string);

    res.json({contato: name});
})


export default router;
