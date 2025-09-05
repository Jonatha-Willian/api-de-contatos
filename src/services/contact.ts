import { readFile, writeFile } from "fs/promises";

const dataSorce: string = './data/list.txt';

export const getContacts = async () =>{
    let list: string[] = [];
    try { 
        const data = await readFile(dataSorce, {encoding: 'utf8'});
        list = data.split('\n');
    }catch(err) {}
    return list
}

export const createContact = async (name: string) => {
    let list = await getContacts()
    list.push(name);
    await writeFile(dataSorce, list.join('\n'));
}

export const deleteContact = async (name:string)  => {
    let list = await getContacts()
    list = list.filter(item => {
        return (item.toLowerCase() != name.toLowerCase());
    })
    await writeFile(dataSorce, list.join('\n'));
}