/**
 * ChatBot Ateliê Ki Fofa - Versão Unificada
 * Contém catálogo completo, dados do ateliê, links clicáveis e visual Boutique Floral & Ouro
 * (Dispensa o arquivo dados-atelie.json externo)
 */

function initChatbot(config = {}) {
  const botData = {
    "bot_metadata": {
      "bot_name": "Assistente Ki Fofa",
      "version": "1.4.0",
      "business_name": "Ateliê Ki Fofa",
      "tagline": "Arte em Macramê, Home Sprays artesanais & Sublimação",
      "language": "pt-BR"
    },
    "business_info": {
      "location": {
        "city": "Taquaritinga",
        "state": "SP",
        "country": "Brasil",
        "delivery_coverage": "Atendimento presencial/local em Taquaritinga - SP e envios para todo o Brasil via Correios e Transportadoras."
      },
      "contacts": {
        "whatsapp": "+5516991954414",
        "whatsapp_formatted": "(16) 99195-4414",
        "whatsapp_link": "https://wa.me/5516991954414",
        "instagram_principal": "@kifofaa",
        "instagram_principal_link": "https://www.instagram.com/kifofaa/",
        "instagram_parceiro": "@venus.emflor",
        "instagram_parceiro_link": "https://www.instagram.com/venus.emflor/"
      },
      "payment_methods": [
        "Pix",
        "Cartão de Crédito",
        "Cartão de Débito",
        "Transferência Bancária"
      ]
    },
    "product_catalog": {
      "macrame": {
        "category_name": "Macramê Exclusivo",
        "description": "Peças tecidas nó a nó com fios 100% algodão resistentes e acabamento artesanal refinado.",
        "items": [
          {
            "id": "macrame-bolsa-bambu",
            "name": "Bolsa com Alça de Bambu",
            "description": "Bolsa artesanal em macramê bicolor ou lisa com alça de madeira/bambu e franjas elegantes.",
            "availability": "Pronta Entrega e Encomenda",
            "specifications": "Fios 100% algodão, alça rígida natural."
          },
          {
            "id": "macrame-bolsa-tote",
            "name": "Bolsa Sacola / Tote Terracota",
            "description": "Bolsa estilosa e espaçosa em tons de terracota, cru ou preto.",
            "availability": "Pronta Entrega e Encomenda",
            "specifications": "Alta resistência, ideal para o dia a dia."
          },
          {
            "id": "macrame-porta-moedas",
            "name": "Porta-Moedas e Mini Carteiras",
            "description": "Acessórios e bolsinhas transversais delicadas para carregar itens essenciais.",
            "availability": "Sob Encomenda",
            "specifications": "Trançados manuais com fecho."
          },
          {
            "id": "macrame-mesa-posta",
            "name": "Mesa Posta (Sousplat & Porta-Copos)",
            "description": "Kits para vestir a mesa com charme e elegância.",
            "availability": "Sob Encomenda",
            "specifications": "Trançado reforçado com franjas aparadas."
          },
          {
            "id": "macrame-espirito-santo",
            "name": "Medalhão Espírito Santo",
            "description": "Peça decorativa para parede/porta com aplique de Espírito Santo para abençoar ambientes.",
            "availability": "Sob Encomenda",
            "specifications": "Detalhes artesanais com nó em franja."
          }
        ]
      },
      "home_spray": {
        "category_name": "Home Sprays Artesanais",
        "description": "Aromatizadores de ambiente artesanais com essências selecionadas premium.",
        "volume": "120ml",
        "availability": "Pronta Entrega",
        "fragrances": [
          { "name": "Bambu", "notes": "Fresco, leve e promovente de bem-estar." },
          { "name": "Algodão", "notes": "Suave, aconchegante e sensação de limpeza." },
          { "name": "Melancia", "notes": "Frutado, alegre e adocicado." },
          { "name": "Capim-Limão", "notes": "Cítrico, herbal e revigorante." }
        ]
      },
      "sublimacao": {
        "category_name": "Linha Sublimação & Lembrancinhas",
        "description": "Artigos personalizados com estampas, fotos ou frases sob medida para eventos e presentes.",
        "availability": "Sob Encomenda",
        "customization_options": "Cores, frases, nomes e temas específicos."
      }
    },
    "intents": [
      {
        "intent": "saudacao",
        "keywords": ["oi", "ola", "bom dia", "boa tarde", "boa noite", "oii", "comecar", "inicio", "menu"],
        "responses": [
          "Olá! Seja muito bem-vindo(a) ao Ateliê Ki Fofa. Sobre qual assunto você gostaria de saber hoje?"
        ],
        "quick_replies": ["Ver Coleções", "Variações & Modelos", "Home Sprays", "Macramê & Bolsas", "Pagamento & Prazos", "WhatsApp"]
      },
      {
        "intent": "variacoes_modelos",
        "keywords": ["variacoes", "variacao", "modelos", "cores", "tamanhos", "opcoes de cor", "mostruario"],
        "responses": [
          "Temos uma página exclusiva com todas as variações de cores, tamanhos e acabamentos organizadas por tópico (Bolsas, Acessórios, Mesa Posta, Home Sprays e Sublimação):\n\nAcesse em: variacoes.html ou clique no botão 'Ver Todas as Variações' no topo da página!"
        ],
        "quick_replies": ["Home Sprays", "Macramê & Bolsas", "Sublimação", "Fazer Encomenda"]
      },
      {
        "intent": "home_spray_fragrancias",
        "keywords": ["home spray", "home sprays", "spray", "sprays", "cheiro", "aroma", "fragrancia", "fragrancias", "perfume", "essencia", "essencias", "bambu", "algodao", "melancia", "capim-limao", "capim limao", "120ml"],
        "responses": [
          "Nossos Home Sprays Artesanais (frasco borrifador de 120ml) estão disponíveis para pronta entrega em 4 fragrâncias selecionadas:\n\n• Bambu — Fresco, leve e botânico, traz sensação imediata de paz e equilíbrio.\n• Algodão — Suave e aconchegante, com toque de roupa limpa para quartos e closets.\n• Melancia — Frutado, solar e doce na medida certa para deixar o ambiente leve.\n• Capim-Limão — Cítrico e herbal marcante, ideal para renovar e revigorar o ar.\n\nTambém montamos kits dupla e kits presenteáveis!"
        ],
        "quick_replies": ["Fazer Encomenda", "Frete & Entrega", "Pagamento & Prazos", "Ver Coleções"]
      },
      {
        "intent": "macrame_bolsas",
        "keywords": ["macrame", "bolsa", "bolsas", "tote", "sacola", "porta-moedas", "porta moedas", "carteira", "sousplat", "mesa posta", "espirito santo"],
        "responses": [
          "Nossa linha de Macramê Autoral é tecida nó a nó com fios 100% algodão:\n\n• Bolsas com Alça de Bambu ou Madeira — Modelos lisos ou bicolores com franjas aparadas à mão.\n• Bolsas Sacola & Tote — Espaçosas e estruturadas, em tons terrosos, cru e preto.\n• Porta-Moedas & Carteiras — Mini carteiras e bolsinhas transversais delicadas.\n• Mesa Posta — Sousplats trançados e porta-copos artesanais.\n• Espírito Santo Decorativo — Medalhões artesanais para parede e porta."
        ],
        "quick_replies": ["Fazer Encomenda", "Pagamento & Prazos", "Home Sprays", "Ver Coleções"]
      },
      {
        "intent": "sublimacao",
        "keywords": ["sublimacao", "personalizado", "personalizados", "lembrancinha", "lembrancinhas", "estampa", "evento", "presente", "caneca", "necessaire"],
        "responses": [
          "Na Linha Sublimação criamos canecas, nécessaires, estojos e lembrancinhas personalizadas sob encomenda com estampas, nomes, fotos e frases exclusivas para eventos, datas especiais e presentes.\n\nVocê pode escolher cores, temas e detalhes diretamente conosco!"
        ],
        "quick_replies": ["Fazer Encomenda", "Pagamento & Prazos", "Ver Coleções"]
      },
      {
        "intent": "consultar_produtos",
        "keywords": ["colecoes", "colecao", "ver colecoes", "produtos", "catalogo", "o que vendem", "opcoes", "linhas", "pecas", "ver produtos"],
        "responses": [
          "No Ateliê Ki Fofa trabalhamos com 3 coleções principais:\n\n1. Macramê Autoral — Bolsas (alça de bambu, tote), porta-moedas, sousplats e medalhões Espírito Santo.\n2. Home Sprays (120ml) — Aromatizadores artesanais nas notas de Bambu, Algodão, Melancia e Capim-Limão.\n3. Linha Sublimação — Lembrancinhas e mimos personalizados sob encomenda.\n\nQual dessas linhas você gostaria de explorar?"
        ],
        "quick_replies": ["Home Sprays", "Macramê & Bolsas", "Sublimação", "Fazer Encomenda"]
      },
      {
        "intent": "pagamento_prazos",
        "keywords": ["pagamento", "pagar", "pix", "cartao", "credito", "debito", "parcela", "prazo", "demora", "tempo", "pronta entrega", "encomenda"],
        "responses": [
          "Formas de Pagamento e Prazos:\n\n• Pagamento: Aceitamos Pix, Cartão de Crédito, Cartão de Débito e Transferência Bancária.\n• Disponibilidade: Home Sprays (120ml) e modelos selecionados de bolsas estão disponíveis para pronta entrega. Peças personalizadas em macramê ou sublimação são produzidas sob encomenda com prazo combinado no momento do pedido."
        ],
        "quick_replies": ["Fazer Encomenda", "Frete & Entrega", "Ver Coleções"]
      },
      {
        "intent": "frete_e_entrega",
        "keywords": ["frete", "entrega", "envio", "envios", "taquaritinga", "correios", "transportadora", "retirada", "cep", "onde fica", "cidade", "localizacao"],
        "responses": [
          "Estamos localizados em Taquaritinga - SP!\n\n• Atendimento Local: Realizamos entrega e retirada em Taquaritinga - SP.\n• Todo o Brasil: Enviamos com todo cuidado via Correios ou Transportadora. Informe seu CEP no WhatsApp para calcularmos o valor e o prazo do frete."
        ],
        "quick_replies": ["Fazer Encomenda", "Pagamento & Prazos", "Redes Sociais"]
      },
      {
        "intent": "redes_sociais",
        "keywords": ["instagram", "insta", "redes", "rede social", "fotos", "seguir", "venus", "kifofaa"],
        "responses": [
          "Acompanhe nossos bastidores, novidades e fotos reais nos nossos perfis oficiais:\n\n• Instagram Ateliê (@kifofaa): https://www.instagram.com/kifofaa/\n• Instagram Parceria (@venus.emflor): https://www.instagram.com/venus.emflor/"
        ],
        "quick_replies": ["Ver Coleções", "Fazer Encomenda", "WhatsApp"]
      },
      {
        "intent": "fazer_encomenda",
        "keywords": ["encomendar", "fazer encomenda", "comprar", "pedido", "agendar", "orcamento", "preco", "valor", "quanto custa", "whatsapp", "falar", "atendente"],
        "responses": [
          "Para consultar valores, personalizar cores/fragrâncias ou fechar seu pedido, toque no link abaixo para abrir nosso WhatsApp:\n\nhttps://wa.me/5516991954414\nTelefone: (16) 99195-4414\n\nVocê também pode preencher o formulário de agendamento na página inicial!"
        ],
        "quick_replies": ["Ver Coleções", "Home Sprays", "Pagamento & Prazos"]
      },
      {
        "intent": "despedida",
        "keywords": ["tchau", "obrigado", "obrigada", "valeu", "ate logo", "agradeco"],
        "responses": [
          "Muito obrigado(a) pelo contato! Sempre que precisar, estaremos por aqui ou no WhatsApp. Tenha um excelente dia!"
        ],
        "quick_replies": ["Ver Coleções", "WhatsApp"]
      }
    ],
    "fallback": {
      "response": "Não consegui identificar sua dúvida com exatidão, mas posso te ajudar com qualquer um dos tópicos abaixo ou te direcionar para o nosso WhatsApp: https://wa.me/5516991954414",
      "quick_replies": ["Ver Coleções", "Home Sprays", "Macramê & Bolsas", "Pagamento & Prazos", "Frete & Entrega", "WhatsApp"]
    }
  };

  function normalizarTexto(texto) {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function renderizarTextoComLinks(container, texto) {
    const regexUrl = /(https?:\/\/[^\s]+|variacoes\.html)/g;
    const partes = texto.split(regexUrl);

    partes.forEach(parte => {
      if (/^(https?:\/\/|variacoes\.html)/.test(parte)) {
        const link = document.createElement('a');
        link.href = parte;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'chat-link';

        if (parte.includes('wa.me')) {
          link.textContent = 'Abrir WhatsApp (16) 99195-4414 ↗';
        } else if (parte.includes('kifofaa')) {
          link.textContent = 'instagram.com/kifofaa ↗';
        } else if (parte.includes('venus.emflor')) {
          link.textContent = 'instagram.com/venus.emflor ↗';
        } else if (parte === 'variacoes.html') {
          link.textContent = 'Abrir Catálogo de Variações ↗';
        } else {
          link.textContent = parte;
        }

        container.appendChild(link);
      } else {
        container.appendChild(document.createTextNode(parte));
      }
    });
  }

  const styles = `
    .kifofa-chat-toggle {
      position: fixed;
      bottom: 26px;
      right: 26px;
      width: 58px;
      height: 58px;
      background: linear-gradient(135deg, #A46244, #B88446);
      color: #FDFBF7;
      border: 1.5px solid #D9B17C;
      border-radius: 50%;
      box-shadow: 0 8px 24px rgba(184, 132, 70, 0.35);
      cursor: pointer;
      font-size: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9998;
      transition: bottom 0.3s ease, transform 0.3s ease;
    }

    body:not(.cookies-aceitos) .kifofa-chat-toggle {
      bottom: 84px;
    }

    .kifofa-chat-toggle:hover {
      transform: translateY(-2px);
    }

    .kifofa-chat-box {
      position: fixed;
      bottom: 96px;
      right: 26px;
      width: 365px;
      max-width: calc(100vw - 36px);
      height: 500px;
      max-height: calc(100vh - 120px);
      background-color: #F5EDE6;
      border: 1.5px solid #B88446;
      border-radius: 20px;
      box-shadow: 0 18px 42px rgba(45, 34, 30, 0.22);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      z-index: 9999;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }

    body:not(.cookies-aceitos) .kifofa-chat-box {
      bottom: 154px;
    }

    .kifofa-chat-box.oculto {
      display: none !important;
    }

    .kifofa-chat-header {
      background: linear-gradient(135deg, #A46244, #B88446);
      color: #FDFBF7;
      padding: 16px 20px;
      border-bottom: 1.5px solid #D9B17C;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .kifofa-chat-header h3 {
      margin: 0;
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.3rem;
      font-weight: 600;
    }

    .kifofa-chat-close {
      background: none;
      border: none;
      color: #FDFBF7;
      font-size: 24px;
      cursor: pointer;
    }

    .kifofa-chat-body {
      flex: 1;
      padding: 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .chat-msg {
      max-width: 85%;
      padding: 11px 15px;
      border-radius: 14px;
      font-size: 0.87rem;
      line-height: 1.5;
      white-space: pre-wrap;
      word-wrap: break-word;
    }

    .chat-msg.bot {
      background-color: #FDFAF7;
      color: #2D221E;
      border: 1.5px solid #B88446;
      align-self: flex-start;
      border-bottom-left-radius: 4px;
    }

    .chat-msg.user {
      background: linear-gradient(135deg, #A46244, #B88446);
      color: #FFFFFF;
      border: 1.5px solid #D9B17C;
      align-self: flex-end;
      border-bottom-right-radius: 4px;
    }

    .chat-link {
      display: inline-block;
      margin-top: 4px;
      color: #966730;
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 3px;
      transition: color 0.2s ease;
    }

    .chat-link:hover {
      color: #A46244;
    }

    .chat-quick-reply {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 2px;
    }

    .chat-quick-btn {
      background-color: #EFE2D8;
      color: #2D221E;
      border: 1.5px solid #B88446;
      border-radius: 50px;
      padding: 6px 13px;
      font-size: 0.76rem;
      cursor: pointer;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-weight: 600;
      transition: all 0.2s ease;
    }

    .chat-quick-btn:hover {
      background: linear-gradient(135deg, #A46244, #B88446);
      color: #FFFFFF;
    }

    .kifofa-chat-footer {
      padding: 12px 14px;
      background-color: #FDFAF7;
      border-top: 1.5px solid #B88446;
      display: flex;
      gap: 8px;
    }

    .kifofa-chat-input {
      flex: 1;
      border: 1.5px solid #B88446;
      background-color: #F5EDE6;
      color: #2D221E;
      border-radius: 50px;
      padding: 9px 15px;
      font-size: 0.86rem;
      font-family: 'Plus Jakarta Sans', sans-serif;
      outline: none;
    }

    .kifofa-chat-send {
      background: linear-gradient(135deg, #A46244, #B88446);
      color: #FDFBF7;
      border: 1.5px solid #D9B17C;
      border-radius: 50%;
      width: 38px;
      height: 38px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
    }
  `;

  const styleTag = document.createElement('style');
  styleTag.innerHTML = styles;
  document.head.appendChild(styleTag);

  const chatHTML = `
    <button id="kifofa-btn-toggle" class="kifofa-chat-toggle" aria-label="Abrir Chat">✦</button>
    <div id="kifofa-box" class="kifofa-chat-box oculto">
      <div class="kifofa-chat-header">
        <h3>✦ Ateliê Ki Fofa</h3>
        <button id="kifofa-btn-close" class="kifofa-chat-close">&times;</button>
      </div>
      <div id="kifofa-messages" class="kifofa-chat-body"></div>
      <div class="kifofa-chat-footer">
        <input type="text" id="kifofa-input" class="kifofa-chat-input" placeholder="Escreva sua dúvida..." />
        <button id="kifofa-btn-send" class="kifofa-chat-send">→</button>
      </div>
    </div>
  `;

  const container = document.createElement('div');
  container.innerHTML = chatHTML;
  document.body.appendChild(container);

  const btnToggle = document.getElementById('kifofa-btn-toggle');
  const btnClose = document.getElementById('kifofa-btn-close');
  const chatBox = document.getElementById('kifofa-box');
  const messagesContainer = document.getElementById('kifofa-messages');
  const inputMsg = document.getElementById('kifofa-input');
  const btnSend = document.getElementById('kifofa-btn-send');

  const saudacao = botData.intents.find(i => i.intent === 'saudacao');
  if (saudacao) {
    addMessage(saudacao.responses[0], 'bot');
    showQuickReplies(saudacao.quick_replies);
  }

  btnToggle.addEventListener('click', () => chatBox.classList.toggle('oculto'));
  btnClose.addEventListener('click', () => chatBox.classList.add('oculto'));

  function handleSend() {
    const text = inputMsg.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    inputMsg.value = '';

    setTimeout(() => {
      processResponse(text);
    }, 350);
  }

  btnSend.addEventListener('click', handleSend);
  inputMsg.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('chat-msg', sender);

    if (sender === 'bot') {
      renderizarTextoComLinks(msgDiv, text);
    } else {
      msgDiv.textContent = text;
    }

    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function showQuickReplies(options) {
    if (!options || !options.length) return;
    const replyContainer = document.createElement('div');
    replyContainer.classList.add('chat-quick-reply');

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.classList.add('chat-quick-btn');
      btn.innerText = opt;
      btn.addEventListener('click', () => {
        addMessage(opt, 'user');
        setTimeout(() => {
          processResponse(opt);
        }, 250);
      });
      replyContainer.appendChild(btn);
    });

    messagesContainer.appendChild(replyContainer);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function processResponse(userText) {
    const textNorm = normalizarTexto(userText);
    let matchedIntent = null;

    for (const item of botData.intents) {
      if (item.keywords.some(kw => textNorm === normalizarTexto(kw))) {
        matchedIntent = item;
        break;
      }
    }

    if (!matchedIntent) {
      for (const item of botData.intents) {
        if (item.keywords.some(kw => textNorm.includes(normalizarTexto(kw)))) {
          matchedIntent = item;
          break;
        }
      }
    }

    if (matchedIntent) {
      const resp = matchedIntent.responses[Math.floor(Math.random() * matchedIntent.responses.length)];
      addMessage(resp, 'bot');
      if (matchedIntent.quick_replies) {
        showQuickReplies(matchedIntent.quick_replies);
      }
    } else {
      addMessage(botData.fallback.response, 'bot');
      showQuickReplies(botData.fallback.quick_replies);
    }
  }
}