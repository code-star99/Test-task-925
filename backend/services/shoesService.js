const prisma = require('../db/client');

async function getAllShoes() {
    return prisma.shoe.findMany();
}

async function addShoe({name, brand}) {
     return prisma.shoe.create({ data: {name, brand} });
}

async function deleteShoe(id) {
    return prisma.shoe.delete({ where: { id: Number(id)} });
}

module.exports = {getAllShoes, addShoe, deleteShoe};