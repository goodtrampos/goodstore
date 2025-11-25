// DADOS DOS PRODUTOS (IDs devem bater com o HTML)
const DISCORD_INVITE = "https://discord.com/invite/qNtF87sM4r";

// --- ENDPOINTS DE AUTENTICAÇÃO (BACKEND) ---
// Configuração para o backend Node.js rodando em http://localhost:3000
const AUTH_API_ENDPOINT = 'http://localhost:3000/api/register'; 
const LOGIN_API_ENDPOINT = 'http://localhost:3000/api/login';
// ------------------------------------------

let cart = [];
let currentProduct = null;
let redirectTimerInterval = null; 
let pixTimerInterval = null;

// --- DADOS PARA GERAÇÃO DE FEEDBACKS FALSOS ---
const fakeUsers = ["L***a M.", "F***e S.", "R***o P.", "A***r N.", "M***l F.", "V***r T.", "C***s A.", "E***u R.", "G***i S.", "H***o L."];
const positivePhrases = [
    "Excelente produto! Exatamente como descrito.",
    "Funcionou perfeitamente na primeira tentativa.",
    "Entrega super rápida, recomendo demais!",
    "Qualidade impecável e suporte atencioso.",
    "Melhor custo-benefício que encontrei.",
    "Comprei e não me arrependo, vale cada centavo.",
    "Atingiu todas as minhas expectativas. Top!",
    "Serviço de alta confiabilidade. Continuarei cliente.",
    "Zero problemas até agora. Produto live.",
    "Incrível! Fiquei muito satisfeito."
];
const productSpecificPhrases = {
    // Site Cloner
    1: ["A clonagem foi idêntica e o checkout integrado é um sonho!", "Recebi o site pronto e comecei a lucrar no mesmo dia."],
    // Esquema Milionario
    2: ["O guia é ouro, a comunidade VIP fez toda a diferença.", "Segui os passos e já recuperei o investimento 5x mais."],
    // Cartão Nubank
    3: ["Cartão 100% live, usei para a compra que precisava.", "Dados precisos e entrega instantânea. Confiança total."],
    // Pacote Scripts
    4: ["As ferramentas são poderosas, meu painel está funcionando perfeitamente.", "Os scripts estão sempre atualizados, vale a pena o VIP."],
    // Discord Nitro
    5: ["Ativação instantânea, 3 meses de Nitro sem dor de cabeça.", "Melhor preço disparado pela licença Nitro."],
    // Conta Primeere
    6: ["Qualidade 4K garantida, perfil exclusivo.", "Acesso imediato e sem quedas. Funciona 100%."],
    // Conta Disney
    7: ["Conta Família ilimitada e com garantia de 30 dias.", "O melhor conteúdo de streaming, sem travamentos."],
    // Notas
    8: ["A qualidade do template é profissional, envio rápido.", "Produto conforme o combinado, recomendo a Good Store."]
};


// --- FUNÇÃO DE GERAÇÃO MASSIVA DE FEEDBACKS (40 POR PRODUTO) ---
function generateFakeFeedbacks(productId, productName) {
    const totalFeedbacks = 40;
    const feedbacks = [];
    const specificPhrases = productSpecificPhrases[productId] || positivePhrases;

    for (let i = 0; i < totalFeedbacks; i++) {
        // Gera 4 ou 5 estrelas (90% de chance para 5 estrelas)
        const stars = Math.random() < 0.9 ? 5 : 4; 
        
        // Escolhe o usuário
        const user = fakeUsers[Math.floor(Math.random() * fakeUsers.length)];

        // Escolhe um comentário (50% de chance de ser um comentário genérico)
        let comment;
        if (Math.random() < 0.5) {
            comment = positivePhrases[Math.floor(Math.random() * positivePhrases.length)];
        } else {
            comment = specificPhrases[Math.floor(Math.random() * specificPhrases.length)];
        }

        feedbacks.push({ user, stars, comment });
    }
    return feedbacks;
}

// --- DADOS DOS PRODUTOS INICIAIS ---
const products = [
    { 
        id: 1, 
        nome: "Site Cloner", 
        preco: 247.00, 
        imagem: "https://media.discordapp.net/attachments/1437255680309465119/1440646333026402354/Site_Cloner_Good_Store.png?ex=69238733&is=692235b3&hm=20b9758c2ea1a806e7cb6130814fd9d3ae589ecb79c8bcd3696be5a5ac4df061&=&format=png&quality=lossless&width=1503&height=845", 
        desc: "Clonamos Absolutamente Qualquer Site que deseja & Integramos Checkout para você pode lucrar com eles !. Serviço sob consulta."
    },
    { 
        id: 2, 
        nome: "Esquema Milionario", 
        preco: 631.00, 
        imagem: "https://media.discordapp.net/attachments/1437255680309465119/1438086247535870034/trampos_good.png?ex=69241a2f&is=6922c8af&hm=763f9f1d2260f98337a4593e9169b6958df04f99c1b2c80f3da19f0db349558a&=&format=png&quality=lossless&width=1496&height=845", 
        desc: "Trampo do 7 Ainda no ar para você faturar 1 Milhão em 2 anos GARANTIDO! Guia completo, passo a passo e acesso exclusivo a comunidade de suporte VIP."
    },
    { 
        id: 3, 
        nome: "Cartão Nubank (R$ 20)", 
        preco: 20.00, 
        imagem: "https://media.discordapp.net/attachments/1437255680309465119/1438086109501591593/banner_card_Good_Store.png?ex=69241a0e&is=6922c88e&hm=0ffed3dad8d2989d63a2a7875ed5072ad90d806cddf8cdc85529b4f741ba499b&=&format=png&quality=lossless&width=1496&height=845", 
        desc: "Bin 5509. Garantimos Dados & Saldo & Live. Ideal para compras rápidas e sigilosas. Entrega imediata."
    },
    {
        id: 4,
        nome: "Pacote Scripts VIP",
        preco: 978.53,
        imagem: "https://media.discordapp.net/attachments/1437255680309465119/1440382493835395213/Apks_Good_Store.png?ex=69272ebb&is=6925dd3b&hm=b51c588308a249eed91937da51b2f9ac5c1c7804e25df7cfd3afc68fd1afbb88&=&format=png&quality=lossless&width=1496&height=845",
        desc: "Acesso vitalício ao nosso painel de ferramentas. Inclui Bot cloner, Spyware, Grabber e atualizações mensais."
    },
    { 
        id: 5, 
        nome: "Discord Nitro (3 Meses)", 
        preco: 29.17, 
        imagem: "https://media.discordapp.net/attachments/1437255680309465119/1441381877360361472/unnamed.jpg?ex=6923913b&is=69223fbb&hm=a1ea4d1f65d3717c48faba4e18fd5aaecd4a0e503c810c3ed41866aaff5cb8f8&=&format=png&width=1126&height=644", 
        desc: "Ative em sua conta e tenha todos os benefícios Nitro: Uploads maiores, HD Streaming, Emojis globais e Boosts."
    },
    { 
        id: 6, 
        nome: "Conta Primeere (Streaming)", 
        preco: 12.90, 
        imagem: "https://images-ext-1.discordapp.net/external/zdEgdhf1G7W2R5jeuo7nMu7IWkUT8uY37nrxmz5waNg/https/cdn.ereemby.com/attachments/17488235863481714imagem.png?format=png&quality=lossless&width=440&height=246", 
        desc: "Acesso completo ao melhor conteúdo de filmes e séries. Qualidade 4K garantida. Perfil exclusivo."
    },
    { 
        id: 7, 
        nome: "Conta Disney (Mensal)", 
        preco: 16.90, 
        imagem: "https://images-ext-1.discordapp.net/external/gTDHAgXXnpGWtOuQRVg5xH-6cUt6mnyuJRbDoo_E69M/https/cdn.ereemby.com/attachments/17451816920824711imagem.png?format=png&quality=lossless&width=1502&height=846", 
        desc: "Filmes ilimitados para você e sua família. Conta privada com suporte e garantia de 30 dias."
    },
    { 
        id: 8, 
        nome: "Casa das Notas Good Store", 
        preco: 37.99, 
        imagem: "https://media.discordapp.net/attachments/1437255680309465119/1441744979629178880/Notas_Falsa_Good_Store.png?ex=692391e5&is=69224065&hm=07a5464b08c84d44ba731b1a67d5143e287577c9f6e502cf88516fc44fa05b66&=&format=png&quality=lossless&width=1496&height=845", 
        desc: "Envio Ultra rapido 1 (tamplate)."
    },
];

// NOVO: Adiciona 40 feedbacks gerados para cada produto
products.forEach(p => {
    p.feedbacks = generateFakeFeedbacks(p.id, p.nome);
});


// --- FUNÇÕES DE MODAL ---

function openProductModal(id) {
    currentProduct = products.find(p => p.id === id);
    if(!currentProduct) return;

    // Reseta Visual
    document.getElementById('m-img').src = currentProduct.imagem;
    document.getElementById('m-title').innerText = currentProduct.nome;
    document.getElementById('m-desc').innerText = currentProduct.desc;
    document.getElementById('m-price').innerText = `R$ ${currentProduct.preco.toFixed(2).replace('.', ',')}`; 
    document.getElementById('m-qtd').value = 1;
    
    // Configurações de visibilidade para MODAL DE PRODUTO
    document.getElementById('qtd-container').style.display = 'flex';
    document.getElementById('btn-add-modal').style.display = 'flex';
    document.getElementById('btn-finalizar-compra').style.display = 'flex'; // Garante que o Checkout esteja visível
    document.getElementById('btn-clear-cart').style.display = 'none'; // Esconde Limpar Carrinho

    // Renderiza os 40 feedbacks gerados
    renderProductFeedbacks(currentProduct.feedbacks);

    // Exibe as seções corretas
    document.getElementById('modal-product-body').style.display = 'flex';
    document.getElementById('pix-screen').style.display = 'none';
    
    // Mostra Modal
    document.getElementById('full-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('full-modal').style.display = 'none';
    if(pixTimerInterval) clearInterval(pixTimerInterval); // Para o timer do PIX
}

function updateModalTotal() {
    if(currentProduct) {
        let qtd = parseInt(document.getElementById('m-qtd').value);
        if (qtd < 1) { qtd = 1; document.getElementById('m-qtd').value = 1; } 
        let total = currentProduct.preco * qtd;
        document.getElementById('m-price').innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
}

// --- FUNÇÃO PARA RENDERIZAR FEEDBACKS NO MODAL ---
function renderProductFeedbacks(feedbacks) {
    const container = document.getElementById('product-feedbacks-container');
    let html = '';

    if (feedbacks && feedbacks.length > 0) {
        container.style.display = 'block';
        html += `<h3>Avaliações (${feedbacks.length} Total):</h3>`;
        // Exibe apenas os 3 primeiros feedbacks para brevidade
        feedbacks.slice(0, 3).forEach(f => {
            // Usa &#9733; para estrela preenchida e &#9734; para vazia
            const stars = '★'.repeat(f.stars) + '☆'.repeat(5 - f.stars);
            html += `
                <div class="feedback-item">
                    <div class="stars">${stars}</div>
                    <p>"${f.comment}"</p>
                    <span>- ${f.user}</span>
                </div>
            `;
        });
    } else {
        container.style.display = 'none';
        html = '';
    }
    
    container.innerHTML = html;
}


// --- FUNÇÕES DO CARRINHO ---

function addToCart(id) {
    let prod = products.find(p => p.id === id);
    if (!prod) return;

    cart.push(prod);
    updateCartIcon();
    
    alert(`✅ ${prod.nome} adicionado ao carrinho!`);
}

function addProductToCartFromModal() {
    if(!currentProduct) return;
    
    let qtd = parseInt(document.getElementById('m-qtd').value);
    
    for(let i=0; i<qtd; i++) {
        cart.push(currentProduct);
    }
    updateCartIcon();
    closeModal();
    alert(`✅ ${qtd}x ${currentProduct.nome} adicionados!`);
}

function updateCartIcon() {
    const countSpan = document.getElementById('cart-count');
    countSpan.innerText = cart.length;
    countSpan.style.display = cart.length > 0 ? 'block' : 'none';
}

// NOVO: Função para limpar o carrinho
window.clearCart = function() {
    cart = [];
    updateCartIcon();
    closeModal();
    alert("Carrinho limpo! Você pode começar uma nova compra.");
}

// NOVO: Função para abrir o Modal do Carrinho
window.openCartModal = function() {
    if(cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    currentProduct = null;

    let total = cart.reduce((sum, item) => sum + item.preco, 0);

    // Configura modal para parecer um carrinho
    document.getElementById('m-img').src = "https://cdn-icons-png.flaticon.com/512/3081/3081840.png"; 
    document.getElementById('m-title').innerText = "Resumo do Pedido";
    
    document.getElementById('product-feedbacks-container').style.display = 'none';

    // Lógica de listagem dos itens (agrupados por quantidade)
    const itemCounts = cart.reduce((acc, item) => {
        acc[item.nome] = (acc[item.nome] || 0) + 1;
        return acc;
    }, {});

    const itemStrings = Object.keys(itemCounts).map(name => {
        const item = products.find(p => p.nome === name);
        return `• ${itemCounts[name]}x ${name} (R$ ${(item.preco * itemCounts[name]).toFixed(2).replace('.', ',')})`;
    });

    let descList = "Seu carrinho contém:\n\n" + itemStrings.join('\n') + "\n\nItens totais: " + cart.length;
    document.getElementById('m-desc').innerText = descList;
    
    document.getElementById('m-price').innerText = `Total a Pagar: R$ ${total.toFixed(2).replace('.', ',')}`; // NOVO TEXTO A PAGAR
    
    // Configuração dos botões no modo Carrinho
    document.getElementById('qtd-container').style.display = 'none'; // Esconde Qtd
    document.getElementById('btn-add-modal').style.display = 'none'; // Esconde Add to Cart
    
    // VISIBILIDADE DOS BOTÕES: Checkout e Limpar
    document.getElementById('btn-finalizar-compra').style.display = 'flex'; // Garante que o Checkout esteja visível
    document.getElementById('btn-clear-cart').style.display = 'flex'; // Mostra Limpar Carrinho

    document.getElementById('modal-product-body').style.display = 'flex';
    document.getElementById('pix-screen').style.display = 'none';
    document.getElementById('full-modal').style.display = 'flex';
}

// --- FUNÇÃO PAGAMENTO (PIX) ---

window.showPixScreen = function() {
    document.getElementById('modal-product-body').style.display = 'none';
    
    const pixScreen = document.getElementById('pix-screen');
    pixScreen.style.display = 'flex';

    if(pixTimerInterval) clearInterval(pixTimerInterval); 
    startTimer(600, document.getElementById('timer'));
}

function startTimer(duration, display) {
    let timer = duration, minutes, seconds;
    pixTimerInterval = setInterval(function () {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        if (--timer < 0) {
            clearInterval(pixTimerInterval);
            display.textContent = "EXPIRADO";
        }
    }, 1000);
}

window.copyPixKey = function() {
    const pixKey = "goodtrampos@gmail.com";
    
    // Uso de navigator.clipboard.writeText para copiar
    if (navigator.clipboard) {
        navigator.clipboard.writeText(pixKey).then(() => {
            alert('Chave PIX copiada com sucesso: goodtrampos@gmail.com');
        }).catch(err => {
            console.error('Falha ao copiar:', err);
            alert('Erro ao copiar a chave PIX. Tente copiar manualmente: goodtrampos@gmail.com');
        });
    } else {
        // Fallback para navegadores antigos
        const tempInput = document.createElement('textarea');
        tempInput.value = pixKey;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        alert('Chave PIX copiada com sucesso: goodtrampos@gmail.com');
    }
}


// --- FUNÇÕES DE AUTENTICAÇÃO (MOCKUP VISUAL, API REAL) ---

window.openAuthModal = function(mode) {
    // Esta função precisaria de um modal de auth dedicado, mas para fins de teste
    // e implementação da API, vamos usar um alert de placeholder.
    alert(`Abrindo modal de ${mode === 'register' ? 'Registro' : 'Login'}. O modal visual não está implementado, mas o JS para a API está pronto. Use o console (F12) para ver os logs da tentativa de API.`);
    console.log(`Pronto para enviar dados para ${mode === 'register' ? AUTH_API_ENDPOINT : LOGIN_API_ENDPOINT}`);
}


// Função para simular o envio de dados de REGISTRO para o backend
window.handleRegistration = async function(email, password, username) { // Assumindo que recebe esses dados de um formulário
    console.log("Tentativa de registro...");
    try {
        const response = await fetch(AUTH_API_ENDPOINT, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password, username }),
        });

        const data = await response.json();

        if (response.ok) {
            console.log("✅ Registro bem-sucedido. Token:", data.token);
            alert(`Registro bem-sucedido! Bem-vindo, ${username}.`);
            // Aqui você salvaria o token no localStorage e redirecionaria o usuário
            // localStorage.setItem('userToken', data.token); 
        } else {
            console.error("❌ Falha no registro:", data.error || data.message);
            alert(`Falha no Registro: ${data.error || data.message}`);
        }
    } catch (error) {
        console.error("❌ Erro de conexão com o backend:", error);
        alert("Erro de conexão com o servidor. Verifique se o backend está rodando em http://localhost:3000.");
    }
}

// Função para simular o envio de dados de LOGIN para o backend
window.handleLogin = async function(identifier, password) { // Assumindo que recebe esses dados de um formulário
    console.log("Tentativa de login...");
    try {
        const response = await fetch(LOGIN_API_ENDPOINT, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ identifier, password }), // identifier pode ser email ou username
        });

        const data = await response.json();

        if (response.ok) {
            console.log("✅ Login bem-sucedido. Token:", data.token);
            alert(`Login bem-sucedido!`);
            // Aqui você salvaria o token no localStorage
            // localStorage.setItem('userToken', data.token); 
        } else {
            console.error("❌ Falha no login:", data.error || data.message);
            alert(`Falha no Login: ${data.error || data.message}`);
        }
    } catch (error) {
        console.error("❌ Erro de conexão com o backend:", error);
        alert("Erro de conexão com o servidor. Verifique se o backend está rodando em http://localhost:3000.");
    }
}
// -----------------------------------------------------------


// --- REDIRECIONAMENTO DISCORD (FUNÇÕES QUE ESTAVAM FALTANDO) ---
window.redirectToDiscord = function() {
    // Esta função precisaria de um modal dedicado, não implementado.
    console.log(`Redirecionando para Discord: ${DISCORD_INVITE}`);
    window.open(DISCORD_INVITE, '_blank');
}

window.toggleSearch = function() {
    console.log("Função de busca não implementada.");
}


// --- NOTIFICAÇÕES DE VENDAS ALEATÓRIAS ---
const vendaPopup = document.getElementById('venda-popup');
const vendaInfo = document.getElementById('venda-info');
const nomesFakeVenda = ["J***r", "M****a", "R***o", "A***s", "L****s", "C***a", "P***o"];
const produtosFakeVenda = ["Conta Primeere", "Discord Nitro", "Esquema Do Milhão", "Cartão Nubank"];

function showRandomSale() {
    const produtoAleatorio = produtosFakeVenda[Math.floor(Math.random() * produtosFakeVenda.length)];
    const usuarioAleatorio = nomesFakeVenda[Math.floor(Math.random() * nomesFakeVenda.length)];
    
    vendaInfo.innerHTML = `${usuarioAleatorio} acabou de adquirir **${produtoAleatorio}**.`;
    
    vendaPopup.style.display = 'block';
    vendaPopup.style.opacity = 0;
    setTimeout(() => { vendaPopup.style.opacity = 1; }, 10); 
    
    setTimeout(() => {
        vendaPopup.style.opacity = 0;
        setTimeout(() => { vendaPopup.style.display = 'none'; }, 500);
    }, 4000); 
}

// Inicia as vendas aleatórias após um pequeno atraso
setTimeout(showRandomSale, 5000); 
setInterval(showRandomSale, 15000);