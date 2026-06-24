import express from "express"
import { prisma } from "./lib/prisma.ts"

const app = express()
const PORT = 3000
app.use(express.json())
app.get("/produtos", async (req, res) =>{

    const user = await prisma.Produtos.findMany()
    res.json(user)
})

app.post("/produtos", async (req, res) => {
    try{
    const { nome, categoria, quantidade } = req.body;
    const NovoProduto = await prisma.Produtos.create({
      data: {
        nome,
        categoria,
        quantidade: parseInt(quantidade, 10)
      }
    });
    return res.status(201).json(NovoProduto);
  } catch(error) {
    return res.status(500).json({ error: "Erro ao cadastrar o Produto." });
  }
});
app.listen(PORT, () => {
  console.log(`server rodando em http://localhost:${PORT}`);
});