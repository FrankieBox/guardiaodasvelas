// Array global para armazenar os produtos adicionados
let listaDeProdutos = [];
let proximoId = 1;

// Funções utilitárias mantidas
const formatarMoeda = (valor) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(valor);
};

// --- 1. FUNÇÃO DE ADICIONAR PRODUTO À LISTA ---
function adicionarProduto() {
    const nome = document.getElementById('pNome').value.trim();
    const precoInput = document.getElementById('pPreco').value;
    const imageUrl = document.getElementById('pImageUrl').value.trim();
    const descricao = document.getElementById('pDescricao').value.trim();
    
    const preco = parseFloat(precoInput);

    if (!nome || isNaN(preco) || preco <= 0 || !imageUrl || !descricao) {
        alert('Por favor, preencha todos os campos do produto corretamente.');
        return;
    }

    // CORREÇÃO: Removida a sintaxe duplicada no objeto
    const novoProduto = {
        id: proximoId++, // Incrementa o ID
        nome: nome,
        preco: preco,
        imageUrl: imageUrl, // SINTAXE CORRETA: chave: valor
        descricao: descricao
    };

    listaDeProdutos.push(novoProduto);
    renderizarListaProdutos();
    
    // Limpar o formulário para o próximo item
    document.getElementById('form-produto').reset();
    document.getElementById('pPreco').value = ''; 
    document.getElementById('pNome').focus();
}

// --- 2. FUNÇÃO DE REMOVER PRODUTO DA LISTA ---
function removerProduto(id) {
    listaDeProdutos = listaDeProdutos.filter(p => p.id !== id);
    renderizarListaProdutos();
}

// --- 3. FUNÇÃO DE ATUALIZAR A INTERFACE DA LISTA ---
function renderizarListaProdutos() {
    const ul = document.getElementById('listaProdutos');
    const btnAdicionar = document.querySelector('.btn-adicionar');
    const btnGerar = document.getElementById('btnGerarCatalogo');

    ul.innerHTML = '';
    
    if (listaDeProdutos.length === 0) {
        ul.innerHTML = '<li style="color: #999;">Nenhum produto adicionado ainda.</li>';
        btnGerar.disabled = true;
    } else {
        listaDeProdutos.forEach(p => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>
                    ${p.nome} - 
                    ${formatarMoeda(p.preco)}
                </span>
                <span class="remover-item" onclick="removerProduto(${p.id})">
                    Remover
                </span>
            `;
            ul.appendChild(li);
        });
        btnGerar.disabled = false;
    }
    
    // Atualiza os contadores
    const count = listaDeProdutos.length;
    btnAdicionar.textContent = `Adicionar Produto à Lista (${count})`;
    btnGerar.textContent = `Gerar Catálogo Final (${count} Produtos)`;
}

// --- 4. FUNÇÃO PRINCIPAL: GERA O CÓDIGO FINAL DO CATÁLOGO ---
function gerarCatalogo() {
    const whatsappNum = document.getElementById('whatsapp').value;
    const codigoTextArea = document.getElementById('codigoHTML');
    const btnBaixar = document.getElementById('btnBaixar');
    
    if (listaDeProdutos.length === 0) {
        alert('Adicione pelo menos um produto antes de gerar o catálogo.');
        return;
    }

    // 1. Cria a estrutura HTML dos produtos para a vitrine
    const produtosHTML = listaDeProdutos.map(p => `
        <div class="produto-card" data-id="${p.id}" data-nome="${p.nome}" data-preco="${p.preco}">
            <img src="${p.imageUrl}" alt="${p.nome}" class="produto-img">
            <h3>${p.nome}</h3>
            <p class="produto-descricao">${p.descricao}</p>
            <p class="produto-preco">${formatarMoeda(p.preco)}</p>
            <button class="btn-adicionar" onclick="adicionarAoCarrinho(${p.id})">
                Adicionar ao Carrinho
            </button>
        </div>
    `).join('');
    
    // 2. Serializa a lista de produtos para injetar no JavaScript do catálogo final
    const produtosJSON = JSON.stringify(listaDeProdutos.reduce((acc, p) => {
        acc[p.id] = { nome: p.nome, preco: p.preco };
        return acc;
    }, {}));

    // --- CÓDIGO HTML E JS QUE SERÁ VISTO PELO CLIENTE (Mini-Loja/Catálogo Final) ---
    // Mantido o código do cliente (carrinho, modal, real-time) sem alterações.
    const codigoFinal = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Catálogo | Guardião das Velas</title>
    <style>
        /* Estilos Otimizados para Carrinho/Catálogo (Mobile-First) */
        body { 
            margin: 0 0 70px 0; /* Margem inferior para o botão fixo */
            padding: 0; 
            background-color: #f4f4f9; 
            font-family: 'Helvetica Neue', Arial, sans-serif; 
            color: #333; 
        }
        .catalogo-header { 
            text-align: center; 
            padding: 20px 0; 
            background-color: #fff; 
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); 
        }
        .catalogo-header h1 { margin: 0; color: #5D4037; }
        
        .produtos-grid { 
            padding: 10px; 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); 
            gap: 20px; 
            max-width: 1200px; 
            margin: 0 auto; 
        }
        .produto-card { 
            background: #fff; 
            border-radius: 8px; 
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); 
            padding: 15px; 
            text-align: center; 
        }
        .produto-img { 
            width: 100%; 
            max-height: 200px; 
            object-fit: cover; 
            border-radius: 6px; 
            margin-bottom: 10px; 
        }
        .produto-descricao { font-size: 0.9em; color: #666; margin-bottom: 10px; }
        .produto-preco { font-size: 1.4em; font-weight: bold; color: #E91E63; margin-bottom: 10px; }
        .btn-adicionar { 
            background-color: #4CAF50; 
            color: white; 
            padding: 10px 15px; 
            border: none; 
            border-radius: 6px; 
            cursor: pointer; 
            font-size: 1em; 
            width: 100%; 
            transition: background-color 0.3s; 
        }
        .btn-adicionar:hover { background-color: #388E3C; }

        /* NOVO: BOTÃO FIXO "IR PARA O CARRINHO" */
        .carrinho-fixo { 
            position: fixed; 
            bottom: 0; 
            left: 0; 
            width: 100%; 
            background-color: #FFC107; /* Cor de alerta */
            color: #333; 
            padding: 15px; 
            text-align: center; 
            font-weight: bold; 
            font-size: 1.1em; 
            box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.1); 
            cursor: pointer; 
            z-index: 1000; 
            display: none; /* Começa escondido */
        }
        
        /* MODAL DE CHECKOUT */
        .modal { 
            display: none; 
            position: fixed; 
            z-index: 1001; 
            left: 0; 
            top: 0; 
            width: 100%; 
            height: 100%; 
            overflow: auto; 
            background-color: rgba(0,0,0,0.4); 
        }
        .modal-content { 
            background-color: #fefefe; 
            margin: 10% auto; 
            padding: 20px; 
            border-radius: 10px; 
            width: 90%; 
            max-width: 500px; 
            box-shadow: 0 5px 15px rgba(0,0,0,0.3); 
        }
        .close-btn { color: #aaa; float: right; font-size: 28px; font-weight: bold; }
        .close-btn:hover, .close-btn:focus { color: #000; text-decoration: none; cursor: pointer; }

        /* Estilos do Carrinho no Modal */
        #listaCarrinho { list-style: none; padding: 0; }
        #listaCarrinho li { 
            display: flex; 
            justify-content: space-between; 
            align-items: center; 
            padding: 10px 0; 
            border-bottom: 1px dashed #eee; 
            font-size: 0.95em; 
        }
        .item-info { flex-grow: 1; text-align: left; }
        .item-total { font-weight: bold; margin-left: 10px; width: 80px; text-align: right; }
        
        /* NOVO: Botões de quantidade */
        .item-quantidade {
            display: flex;
            align-items: center;
            margin-left: 10px;
        }
        .item-quantidade button {
            background-color: #ddd;
            border: none;
            padding: 5px 10px;
            cursor: pointer;
            font-size: 1em;
            line-height: 1;
        }
        .item-quantidade span {
            padding: 0 10px;
            font-weight: bold;
        }
        
        #carrinhoTotal { font-size: 1.5em; font-weight: bold; margin-top: 15px; text-align: right; color: #E91E63; }

        /* Formulário do Cliente */
        .form-cliente label { display: block; text-align: left; margin-top: 10px; margin-bottom: 5px; font-weight: bold; font-size: 0.9em; }
        .form-cliente input { width: 100%; padding: 8px; margin-bottom: 10px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; text-align: left; }
        
        /* Botões de Ação no Modal */
        .modal-actions { display: flex; justify-content: space-between; margin-top: 20px; }
        #btnFinalizarPedido { 
            background-color: #28a745; 
            width: 65%; /* Ocupa mais espaço */
            padding: 12px;
        }
        #btnFinalizarPedido:disabled { background-color: #ccc; cursor: not-allowed; }
        
        /* NOVO: Botão Voltar/Continuar Comprando */
        #btnContinuarComprando {
            background-color: #007bff;
            width: 30%;
            padding: 12px;
        }
        #btnContinuarComprando:hover { background-color: #0056b3; }
    </style>
</head>
<body>
    <div class="catalogo-header">
        <h1>Guardião das Velas</h1>
        <p>Seu catálogo de aromas artesanais.</p>
    </div>

    <div class="produtos-grid">
        ${produtosHTML}
    </div>

    <div class="carrinho-fixo" id="carrinhoFixo" onclick="abrirModalCarrinho()">
        Ir para o Carrinho (<span id="contadorItens">0</span> itens)
    </div>

    <div id="modalCarrinho" class="modal">
        <div class="modal-content">
            <span class="close-btn" onclick="fecharModalCarrinho()">&times;</span>
            <h2>Seu Pedido</h2>

            <ul id="listaCarrinho"></ul>
            <p id="carrinhoTotal">Total: R$ 0,00</p>
            
            <hr style="border: 0; height: 1px; background: #eee; margin: 15px 0;">

            <h3>Seus Dados para o Pedido</h3>
            <form id="form-cliente" class="form-cliente">
                <label for="nomeCliente">Seu Nome Completo *</label>
                <input type="text" id="nomeCliente" required>

                <label for="telefoneCliente">Seu Telefone * (com DDD)</label>
                <input type="text" id="telefoneCliente" required placeholder="Ex: (11) 99999-9999">

                <label for="emailCliente">Seu E-mail (Opcional)</label>
                <input type="email" id="emailCliente">
                
                <label for="enderecoCliente">Endereço de Entrega *</label>
                <input type="text" id="enderecoCliente" required placeholder="Rua, Número, Bairro, Cidade, Estado">
            </form>

            <div class="modal-actions">
                <button id="btnContinuarComprando" onclick="fecharModalCarrinho()">
                    &#8592; Comprar Mais
                </button>
                <button id="btnFinalizarPedido" disabled onclick="finalizarPedido()">
                    Finalizar Pedido (WhatsApp)
                </button>
            </div>
        </div>
    </div>

    <script>
        // Variáveis fixas injetadas no código final
        const WHATSAPP_NUMERO = '${whatsappNum}';
        const DADOS_PRODUTOS = ${produtosJSON};
        
        // --- FUNÇÕES UTILITÁRIAS ---

        const formatarMoedaCliente = (valor) => {
            return new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
            }).format(valor);
        };
        
        // --- FUNÇÕES DO CARRINHO (usa localStorage) ---
        
        const lerCarrinho = () => {
            const carrinho = localStorage.getItem('carrinhoGuardião');
            return carrinho ? JSON.parse(carrinho) : {};
        };
        
        const salvarCarrinho = (carrinho) => {
            localStorage.setItem('carrinhoGuardião', JSON.stringify(carrinho));
            // Chama a atualização da interface do botão fixo
            atualizarInterfaceCarrinho(); 
        };

        const adicionarAoCarrinho = (produtoId) => {
            const carrinho = lerCarrinho();
            
            if (carrinho[produtoId]) {
                carrinho[produtoId]++;
            } else {
                carrinho[produtoId] = 1;
            }
            salvarCarrinho(carrinho);
            console.log(\`Produto \${produtoId} adicionado. Total: \${lerCarrinho()[produtoId]}\`);
        };
        
        const alterarQuantidade = (produtoId, acao) => {
            const carrinho = lerCarrinho();
            let quantidade = carrinho[produtoId] || 0;

            if (acao === 'mais') {
                quantidade++;
            } else if (acao === 'menos') {
                quantidade--;
            }
            
            if (quantidade <= 0) {
                delete carrinho[produtoId]; 
            } else {
                carrinho[produtoId] = quantidade;
            }
            
            salvarCarrinho(carrinho); 
            renderizarCarrinho(); 
        };

        const renderizarCarrinho = () => {
            const carrinho = lerCarrinho();
            const listaCarrinho = document.getElementById('listaCarrinho');
            
            listaCarrinho.innerHTML = '';
            let totalGeral = 0;
            
            for (const id in carrinho) {
                const item = DADOS_PRODUTOS[id];
                const quantidade = carrinho[id];
                const subtotal = item.preco * quantidade;
                
                totalGeral += subtotal;

                const li = document.createElement('li');
                li.innerHTML = \`
                    <div class="item-info">
                        \${item.nome}
                    </div>
                    <div class="item-quantidade">
                        <button onclick="alterarQuantidade(\${id}, 'menos')">-</button>
                        <span>\${quantidade}</span>
                        <button onclick="alterarQuantidade(\${id}, 'mais')">+</button>
                    </div>
                    <div class="item-total">
                        \${formatarMoedaCliente(subtotal)}
                    </div>
                \`;
                listaCarrinho.appendChild(li);
            }
            
            document.getElementById('carrinhoTotal').textContent = 'Total: ' + formatarMoedaCliente(totalGeral);
            
            validarFinalizacao();
        };

        // --- FUNÇÕES DO MODAL/INTERFACE ---
        
        const abrirModalCarrinho = () => {
            renderizarCarrinho(); 
            document.getElementById('modalCarrinho').style.display = 'block';
        };

        const fecharModalCarrinho = () => {
            document.getElementById('modalCarrinho').style.display = 'none';
        };
        
        window.onclick = function(event) {
            const modal = document.getElementById('modalCarrinho');
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
        
        const validarFinalizacao = () => {
            const carrinho = lerCarrinho();
            const btnFinalizar = document.getElementById('btnFinalizarPedido');
            
            const nomeCliente = document.getElementById('nomeCliente').value.trim();
            const telefoneCliente = document.getElementById('telefoneCliente').value.trim();
            const enderecoCliente = document.getElementById('enderecoCliente').value.trim();
            
            const carrinhoVazio = Object.keys(carrinho).length === 0;
            const camposVazios = !nomeCliente || !telefoneCliente || !enderecoCliente;

            if (carrinhoVazio) {
                btnFinalizar.disabled = true;
                btnFinalizar.textContent = 'Carrinho Vazio';
            } else if (camposVazios) {
                btnFinalizar.disabled = true;
                btnFinalizar.textContent = 'Preencha Seus Dados';
            } else {
                btnFinalizar.disabled = false;
                btnFinalizar.textContent = 'Finalizar Pedido (WhatsApp)';
            }
        };

        const atualizarInterfaceCarrinho = () => {
            const carrinho = lerCarrinho();
            let totalUnidades = 0;
            for (const id in carrinho) {
                totalUnidades += carrinho[id];
            }
            
            const carrinhoFixo = document.getElementById('carrinhoFixo');
            
            if (totalUnidades > 0) {
                carrinhoFixo.style.display = 'block';
                carrinhoFixo.textContent = \`Ir para o Carrinho (\${totalUnidades} itens)\`;
            } else {
                carrinhoFixo.style.display = 'none';
            }
        };


        const finalizarPedido = () => {
            const carrinho = lerCarrinho();
            const nomeCliente = document.getElementById('nomeCliente').value.trim();
            const telefoneCliente = document.getElementById('telefoneCliente').value.trim();
            const emailCliente = document.getElementById('emailCliente').value.trim();
            const enderecoCliente = document.getElementById('enderecoCliente').value.trim();
            
            if (Object.keys(carrinho).length === 0 || !nomeCliente || !telefoneCliente || !enderecoCliente) {
                return;
            }
            
            let totalGeral = 0;
            let detalhesPedido = '';

            for (const id in carrinho) {
                const item = DADOS_PRODUTOS[id];
                const quantidade = carrinho[id];
                const subtotal = item.preco * quantidade;
                
                totalGeral += subtotal;
                detalhesPedido += \`\${quantidade}x \${item.nome} - \${formatarMoedaCliente(subtotal)}\n\`;
            }

            const totalFormatado = formatarMoedaCliente(totalGeral);

            // 1. Cria a mensagem do ticket
            const mensagemPedido = \`*🛍️ NOVO PEDIDO - GUARDIÃO DAS VELAS*
------------------------------
*DADOS DO CLIENTE:*
*Nome:* \${nomeCliente}
*Telefone:* \${telefoneCliente}
\${emailCliente ? '*E-mail:* ' + emailCliente + '\\n' : ''}*Endereço:* \${enderecoCliente}
------------------------------
*DETALHES DO PEDIDO:*
\${detalhesPedido}
*TOTAL GERAL:* \${totalFormatado}
------------------------------
Por favor, confirme a disponibilidade e o valor do frete.
\`;

            // 2. Limpa o carrinho e redireciona
            localStorage.removeItem('carrinhoGuardião');
            
            const mensagemCodificada = encodeURIComponent(mensagemPedido);
            const linkWhatsapp = \`https://wa.me/\${WHATSAPP_NUMERO}?text=\${mensagemCodificada}\`;

            window.open(linkWhatsapp, '_blank');
            fecharModalCarrinho();
            atualizarInterfaceCarrinho();
        };

        // Carregar dados e listeners
        document.addEventListener('DOMContentLoaded', () => {
            atualizarInterfaceCarrinho();
            
            const formInputs = document.querySelectorAll('#modalCarrinho input');
            formInputs.forEach(input => {
                input.addEventListener('input', validarFinalizacao);
            });
            
            document.getElementById('btnContinuarComprando').addEventListener('click', fecharModalCarrinho);
        });
    </script>
</body>
</html>
    `.trim();

    // 3. EXIBE O CÓDIGO E HABILITA O BOTÃO BAIXAR
    codigoTextArea.value = codigoFinal;
    btnBaixar.disabled = false;
}

// FUNÇÃO PARA GERAR E BAIXAR O ARQUIVO HTML (Mantida)
function baixarCodigoHTML() {
    const codigoTextArea = document.getElementById('codigoHTML');
    const codigo = codigoTextArea.value;
    const nomeArquivo = 'catalogo_guardiao_das_velas.html';

    if (!codigo) {
        alert('Nenhum código gerado para download.');
        return;
    }
    
    const blob = new Blob([codigo], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = nomeArquivo;
    
    document.body.appendChild(link);
    link.click();
    
    document.body.removeChild(link);
}

// Inicializa a lista ao carregar a página
document.addEventListener('DOMContentLoaded', renderizarListaProdutos);
