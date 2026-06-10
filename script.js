// Dados Dinâmicos dos Componentes (Array de Objetos)
const tecnologias = [
    {
        titulo: "Inteligência Artificial Operacional",
        descricao: "Softwares inteligentes analisam o microclima e as condições de solo em tempo real, fornecendo orientações precisas diretamente no smartphone dos sucessores.",
        imagem: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600"
    },
    {
        titulo: "Mapeamento Multiespectral por Drones",
        descricao: "Identifique pragas e falhas de irrigação antes que se tornem visíveis ao olho humano, reduzindo drasticamente o uso de defensivos agrícolas.",
        imagem: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=600"
    },
    {
        titulo: "Sensores IoT de Nutrição de Solo",
        descricao: "Hardware avançado em malha fechada que entrega dados volumétricos de umidade, NPK e Ph, convertendo dados abstratos em lucros tangíveis.",
        imagem: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600"
    }
];

const faqs = [
    {
        pergunta: "Como convencer a nova geração a permanecer na propriedade rural?",
        resposta: "O jovem busca propósito conectado à inovação e tecnologia. Ao transformar a fazenda tradicional em um ecossistema agroecológico digital moderno, você oferece o dinamismo do ecossistema de startups dentro do legado familiar."
    },
    {
        pergunta: "A implementação dessas tecnologias sustentáveis é muito cara?",
        resposta: "Não. A transição é modular e baseada no ROI (Retorno sobre o Investimento). Os cortes em custos de insumos químicos e otimização de combustível amortizam o investimento inicial logo nos primeiros 12 meses."
    },
    {
        pergunta: "Como iniciar o processo de governança profissional?",
        resposta: "O primeiro passo é mapear o perfil da propriedade e das competências de cada membro da família. Nosso programa cria um plano estratégico alinhando as expectativas dos fundadores com as habilidades digitais dos herdeiros."
    }
];

// Inicialização de Elementos
document.addEventListener("DOMContentLoaded", () => {
    renderCarousel();
    renderAccordion();
    setupAccessibility();
    setupCarouselLogic();
    setupFormValidation();
});

// Renderização do Carrossel
function renderCarousel() {
    const track = document.getElementById("carousel-track");
    if (!track) return;
    
    track.innerHTML = tecnologias.map(item => `
        <div class="carousel-item">
            <img src="${item.imagem}" alt="${item.titulo}" class="carousel-img">
            <div class="carousel-info">
                <h3>${item.titulo}</h3>
                <p>${item.descricao}</p>
            </div>
        </div>
    `).join('');
}

// Renderização do Acordeão
function renderAccordion() {
    const container = document.getElementById("faq-accordion");
    if (!container) return;

    container.innerHTML = faqs.map((faq, idx) => `
        <div class="accordion-item">
            <button class="accordion-header" data-index="${idx}" aria-expanded="false">
                ${faq.pergunta}
                <i class="fa-solid fa-chevron-down"></i>
            </button>
            <div class="accordion-content">
                <p>${faq.resposta}</p>
            </div>
        </div>
    `).join('');

    // Lógica do Acordeão
    const headers = container.querySelectorAll(".accordion-header");
    headers.forEach(header => {
        header.addEventListener("click", () => {
            const content = header.nextElementSibling;
            const isOpen = header.classList.contains("active");
            
            // Fecha todos
            headers.forEach(h => {
                h.classList.remove("active");
                h.setAttribute("aria-expanded", "false");
                h.nextElementSibling.style.maxHeight = null;
            });

            if (!isOpen) {
                header.classList.add("active");
                header.setAttribute("aria-expanded", "true");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
}

// Lógica de Movimentação do Carrossel
function setupCarouselLogic() {
    const track = document.getElementById("carousel-track");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    if (!track || !prevBtn || !nextBtn) return;

    let currentIndex = 0;

    function updateCarouselPosition() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % tecnologias.length;
        updateCarouselPosition();
    });

    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + tecnologias.length) % tecnologias.length;
        updateCarouselPosition();
    });
}

// Acessibilidade (Fontes e Contraste)
function setupAccessibility() {
    const btnDecrease = document.getElementById("btn-font-decrease");
    const btnIncrease = document.getElementById("btn-font-increase");
    const btnContrast = document.getElementById("btn-contrast");
    const htmlElement = document.documentElement;

    btnIncrease.addEventListener("click", () => {
        let currentSize = parseFloat(window.getComputedStyle(htmlElement).fontSize);
        let newSize = currentSize + 2;
        if (newSize <= 24) {
            htmlElement.style.fontSize = newSize + "px";
        }
    });

    btnDecrease.addEventListener("click", () => {
        let currentSize = parseFloat(window.getComputedStyle(htmlElement).fontSize);
        let newSize = currentSize - 2;
        if (newSize >= 12) {
            htmlElement.style.fontSize = newSize + "px";
        }
    });

    btnContrast.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
        const icon = btnContrast.querySelector("i");
        if (document.body.classList.contains("high-contrast")) {
            icon.className = "fa-solid to-contrast fa-sun";
        } else {
            icon.className = "fa-solid to-contrast fa-moon";
        }
    });
}

// Validação Básica e Envio do Formulário
function setupFormValidation() {
    const form = document.getElementById("form-conversao");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const whatsapp = document.getElementById("whatsapp").value.trim();
        const tamanho = document.getElementById("tamanho").value;

        if (nome && email && whatsapp && tamanho) {
            alert(`Obrigado pelo envio, ${nome}! Nosso especialista em governança e sucessão rural entrará em contato em menos de 24 horas.`);
            form.reset();
        } else {
            alert("Por favor, preencha todos os campos obrigatórios.");
        }
    });
}