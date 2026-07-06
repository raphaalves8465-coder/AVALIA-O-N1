// URL da API simulada pelo JSON Server
const API_URL = 'http://localhost:3000/alunos';

async function carregarMural() {
    const container = document.getElementById('mural-container');

    try {
        // 1. Faz a requisição dos dados usando Fetch API
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Não foi possível obter os dados do servidor.');
        }

        const dados = await response.json();

        // 2. Captura o conteúdo do template Handlebars do HTML
        const templateSource = document.getElementById('aluno-template').innerHTML;

        // 3. Compila o template usando a biblioteca Handlebars
        const templateCompilado = Handlebars.compile(templateSource);

        // Como o JSON Server retorna um array direto ou um objeto, ajustamos para garantir a estrutura
        // Passamos um objeto { alunos: [...] } para o template
        const contexto = { alunos: Array.isArray(dados) ? dados : dados.alunos };

        // 4. Executa o template com os dados recebidos
        const htmlResultado = templateCompilado(contexto);

        // 5. Injeta o HTML gerado dentro do container da página
        container.innerHTML = htmlResultado;

    } catch (error) {
        console.error('Erro ao carregar o mural:', error);
        
        // Mensagem amigável caso o servidor esteja desligado (Requisito obrigatório)
        container.innerHTML = `
            <div class="mensagem-erro">
                <h2>⚠️ Eita! O Mural está indisponível.</h2>
                <p>Não conseguimos nos conectar à API dos alunos. Certifique-se de que o <strong>JSON Server</strong> está rodando localmente na porta 3000!</p>
                <code class="codigo-ajuda">npx json-server --watch db.json</code>
            </div>
        `;
    }
}

// Executa a função assim que a página termina de carregar
document.addEventListener('DOMContentLoaded', carregarMural);