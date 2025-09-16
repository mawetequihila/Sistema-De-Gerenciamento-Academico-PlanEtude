📘 planÉtude – Plataforma Acadêmica Inteligente

O planÉtude é uma plataforma digital inovadora que combina gestão acadêmica com inteligência artificial e conteúdos multimídia, oferecendo uma experiência de estudo completa, interativa e imersiva.

Além de funcionalidades tradicionais como gerenciamento de disciplinas, tarefas, provas e notas, o sistema agora conta com um Scanner Inteligente de Livros, que permite ao estudante apontar a câmera do celular ou carregar uma imagem de texto físico para receber em tempo real:

📑 Resumo do conteúdo

💡 Dicas de estudo personalizadas

🎥 Sugestões de vídeos complementares

Esse recurso foi desenvolvido com a integração do Tesseract.js (OCR para extrair texto de imagens) e da API Gemini (Google AI), que processa o texto escaneado e gera insights de aprendizagem instantâneos.

🚀 Funcionalidades Principais

Gerenciamento de disciplinas: cadastro, edição e consulta.

Controle de provas e notas: visualização e atualização de desempenho.

Tarefas acadêmicas: registro e acompanhamento de pendências.

Perfil do usuário editável: alteração de nome, email e foto.

Scanner Inteligente:

Reconhecimento de texto a partir de imagens ou câmera (OCR via Tesseract.js).

Resumos automáticos via Gemini API.

Sugestões multimídia (vídeos, dicas e flashcards).

Interface repaginada e responsiva: moderna, intuitiva e jovem.

Conteúdos 3D com Three.js: gráficos dinâmicos, mapas mentais flutuantes e animações interativas.

🛠️ Tecnologias Utilizadas
Frontend

HTML5, CSS3 e JavaScript ES6+

Three.js → renderização de objetos e gráficos 3D.

Backend

Node.js → ambiente de execução.

Express.js → gerenciamento de rotas e APIs.

MySQL → armazenamento de usuários, notas, disciplinas, tarefas e provas.

Multer → upload e gerenciamento de imagens de perfil.

Integrações

Tesseract.js → OCR (reconhecimento de texto em imagens).

Gemini API → inteligência artificial para geração de resumos, dicas e conteúdos personalizados.

📲 Funcionamento

O usuário acessa o sistema e faz login em sua conta.

Pode gerenciar suas disciplinas, provas, tarefas e acompanhar suas notas.

Ao utilizar o Scanner Inteligente, basta apontar a câmera ou enviar uma imagem de um livro/texto:

O Tesseract.js reconhece e extrai o conteúdo.

O Gemini API gera instantaneamente um resumo.

O site sugere vídeos e dicas para reforçar o aprendizado.

Gráficos e modelos 3D aparecem via Three.js, tornando o estudo mais visual e envolvente.

📸 Demonstração Visual

Dashboard interativa com cards animados.

Gráficos 3D representando notas e progresso.


Scanner Inteligente com pop-up de resumos e vídeos sugeridos.

📌 Como Rodar o Projeto

Clone o repositório:

git clone https://github.com/seu-usuario/planetude.git
cd planetude


Instale as dependências:

npm install


Configure o banco de dados MySQL e ajuste o arquivo database.js.

Configure a chave da Gemini API em .env:

GEMINI_API_KEY=your_api_key_here


Inicie o servidor:

npm start


Acesse no navegador:

http://localhost:3000

👨‍💻 Equipe de Desenvolvimento

Mawete Quihila

👉 O planÉtude representa uma nova forma de estudar, unindo OCR (Tesseract.js), IA (Gemini) e visualização 3D (Three.js) para oferecer ao aluno uma jornada de aprendizagem mais interativa, personalizada e eficiente.