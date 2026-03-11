require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// 1. Importando o Gemini
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 2. Inicializando o Gemini com a sua chave do .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/briefing", async (req, res) => {
  try {
    const { notificacoes } = req.body;
    console.log("🔔 OPÁ! O tablet enviou isso aqui:", notificacoes);

    const prompt = `
Analise as notificações abaixo e crie um resumo extremamente curto, direto e sem firulas.

Regras:
1. Retorne APENAS uma linha no formato: [Símbolo] [Remetente]: [Resumo de até 10 palavras]
2. Símbolos: Use 🔴 para Urgente, 🟡 para Importante, e 🟢 para Pode ignorar.
3. Não adicione nenhuma formatação Markdown (como ** ou *).

Notificações:
${notificacoes.join("\n")}
`;

  //  // 3. Chamando o modelo do Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    // 4. Gerando e extraindo o texto da resposta
    const result = await model.generateContent(prompt);
    const respostaIA = result.response.text();
  
    console.log("🧠 O Gemini respondeu:\n", respostaIA);

    // Devolvendo para o Android
    res.json({ resumo: respostaIA });

  } catch (error) {
    console.error("❌ Erro no Gemini:", error);
    res.status(500).json({ erro: "Erro ao gerar briefing" });
  }
});

// A nuvem vai preencher o process.env.PORT. Se rodar no seu PC, ele usa a 3000.
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});