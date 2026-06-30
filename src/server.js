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

app.put("/produtos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, categoria, quantidade } = req.body;

    const produtoAtualizado = await prisma.Produtos.update({
      where: { id: Number(id) }, 
      data: {
        nome,
        categoria,
        quantidade: quantidade !== undefined ? parseInt(quantidade, 10) : undefined
      }
    });

    return res.status(200).json(produtoAtualizado);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Produto não encontrado." });
    }
    return res.status(500).json({ error: "Erro ao atualizar o Produto." });
  }
});

app.delete("/produtos/:id", async(req, res) =>{
  const {id} = req.params
  await prisma.produtos.delete({
     where: {id: Number(id)}
  })

  res.status(204).send() 
})