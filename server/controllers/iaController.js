// DENTRO DE: server/controllers/iaController.js
const asyncHandler = require('../middleware/asyncHandler');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Inicializa o cliente de IA com a sua chave de API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.analisarTexto = asyncHandler(async (req, res) => {
  const { texto } = req.body;
  if (!texto) {
    return res.status(400).json({ error: 'O texto é obrigatório.' });
  }

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
   Você é um tutor especialista chamado PlanÉtude. O tópico é "${texto}".
    Gere uma resposta em formato JSON com os seguintes campos:
    - "explicacao": Uma explicação concisa e clara do tópico em no máximo 3 frases.
    - "dicas": Uma lista de 3 dicas de estudo práticas sobre o tópico.
    - "topicosDeVideo": Uma lista de 3 sugestões de termos de pesquisa para encontrar vídeos educativos no YouTube sobre o tópico.
    O JSON deve ser válido e nada mais.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const jsonText = response.text().replace(/```json|```/g, '').trim(); // Limpa o markdown do JSON
    
    // Valida e envia o JSON
    const data = JSON.parse(jsonText);
    res.status(200).json(data);

  } catch (error) {
    console.error("Erro da API do Gemini:", error);
    res.status(500).json({ error: "Não foi possível gerar o conteúdo." });
  }
});
