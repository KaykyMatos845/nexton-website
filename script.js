document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // NAVEGAÇÃO E MENU MOBILE
  // ==========================================
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = document.querySelectorAll('.nav-link, .mob-link');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
  }

  // Active state update on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Fecha menu mobile ao clicar no link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
      }
    });
  });


  // ==========================================
  // DADOS DO CATÁLOGO DE PRODUTOS
  // ==========================================
  const catalogData = [
    {
      id: 'eletricos',
      title: 'Materiais Elétricos',
      description: 'Infraestrutura elétrica, proteção e manobra para ambientes industriais.',
      subs: [
        { name: 'Infraestrutura', items: ['Eletrodutos rígidos e flexíveis', 'Eletrocalhas e perfilados', 'Caixas de passagem'] },
        { name: 'Proteção', items: ['Disjuntores termomagnéticos', 'Relés de proteção', 'Fusíveis e bases'] },
        { name: 'Manobra e Comando', items: ['Contatores industriais', 'Botoeiras e sinalizadores', 'Chaves seletoras'] }
      ]
    },
    {
      id: 'epis',
      title: 'EPI\'s e Segurança',
      description: 'Proteção integral para trabalhadores em ambientes de risco.',
      subs: [
        { name: 'Proteção em Altura', items: ['Cintos de segurança', 'Talabartes e trava-quedas', 'Linhas de vida'] },
        { name: 'Proteção Auditiva', items: ['Protetores tipo concha', 'Protetores de inserção', 'Abafadores de ruído'] },
        { name: 'Proteção de Membros', items: ['Luvas de raspa e vaqueta', 'Calçados de segurança', 'Mangotes e perneiras'] }
      ]
    },
    {
      id: 'cabos',
      title: 'Fios e Cabos',
      description: 'Condutores elétricos para transmissão de energia e sinais.',
      subs: [
        { name: 'Energia BT/MT', items: ['Cabos flexíveis 750V/1kV', 'Cabos XLPE média tensão', 'Cabos nus'] },
        { name: 'Controle', items: ['Cabos multipolares blindados', 'Cabos chatos para ponte rolante', 'Cabos de comando'] },
        { name: 'Instrumentação', items: ['Cabos para sensores', 'Cabos termopar', 'Cabos RS-485'] }
      ]
    },
    {
      id: 'smart',
      title: 'Smart Building',
      description: 'Tecnologia para infraestrutura predial inteligente e segurança.',
      subs: [
        { name: 'Redes', items: ['Cabos de rede estruturada', 'Patch panels', 'Racks industriais'] },
        { name: 'Segurança (CFTV)', items: ['Câmeras IP', 'Gravadores (NVR/DVR)', 'Controle de acesso'] },
        { name: 'Energia (UPS)', items: ['Nobreaks corporativos', 'Baterias seladas', 'Estabilizadores de tensão'] }
      ]
    },
    {
      id: 'automacao',
      title: 'Automação Industrial',
      description: 'Componentes para controle fabril e otimização de processos.',
      subs: [
        { name: 'Controle Lógico', items: ['CLPs (Controladores Lógicos Programáveis)', 'Módulos de I/O', 'Fontes de alimentação'] },
        { name: 'Interfaces (IHM)', items: ['Painéis IHM Touch', 'Monitores industriais', 'IHM com teclado'] },
        { name: 'Acionamentos', items: ['Inversores de frequência', 'Softstarters', 'Servomotores e Drives'] },
        { name: 'Redes Industriais', items: ['Switches industriais', 'Gateways Profinet/Modbus', 'Cabos de rede industrial'] }
      ]
    },
    {
      id: 'iluminacao',
      title: 'Iluminação',
      description: 'Sistemas de iluminação eficientes para plantas industriais.',
      subs: [
        { name: 'Iluminação Industrial', items: ['Luminárias High Bay LED', 'Refletores industriais', 'Iluminação à prova de explosão'] },
        { name: 'Componentes', items: ['Lâmpadas LED tubulares', 'Reatores eletrônicos', 'Drivers LED'] }
      ]
    },
    {
      id: 'laboratorial',
      title: 'Instrumentos Laboratoriais',
      description: 'Equipamentos e vidrarias para análise e controle de qualidade.',
      subs: [
        { name: 'Equipamentos', items: ['Estufas de secagem', 'Balanças analíticas', 'Agitadores magnéticos'] },
        { name: 'Vidrarias', items: ['Béqueres e Erlenmeyers', 'Provetas graduadas', 'Pipetas volumétricas'] }
      ]
    },
    {
      id: 'pecas',
      title: 'Peças Industriais',
      description: 'Componentes mecânicos essenciais para a manutenção.',
      subs: [
        { name: 'Transmissão', items: ['Rolamentos (Esfera, Rolo)', 'Mancais industriais', 'Polias e Correias'] },
        { name: 'Fluxo', items: ['Válvulas gaveta/esfera', 'Flanges', 'Tubos industriais'] }
      ]
    },
    {
      id: 'hidraulica',
      title: 'Hidráulica e Pneumática',
      description: 'Sistemas de potência fluídica e automação pneumática.',
      subs: [
        { name: 'Pneumática', items: ['Cilindros pneumáticos', 'Unidades FRL (Filtro, Regulador, Lubrificador)', 'Válvulas direcionais'] },
        { name: 'Hidráulica', items: ['Conexões e adaptadores', 'Mangueiras de alta pressão', 'Motores hidráulicos'] }
      ]
    },
    {
      id: 'suprimentos',
      title: 'Suprimentos Corporativos',
      description: 'Materiais para operação administrativa e logística.',
      subs: [
        { name: 'Escritório', items: ['Papelaria técnica', 'Equipamentos de TI', 'Mobiliário corporativo'] }
      ]
    },
    {
      id: 'embalagens',
      title: 'Embalagens e Descartáveis',
      description: 'Soluções para acondicionamento e consumo interno.',
      subs: [
        { name: 'Embalagens', items: ['Filme Stretch', 'Fitas adesivas industriais', 'Caixas de papelão'] },
        { name: 'Descartáveis', items: ['Copos para água e café', 'Papel toalha e higiênico institucional'] }
      ]
    },
    {
      id: 'limpeza',
      title: 'Material de Limpeza e Higiene',
      description: 'Produtos profissionais para sanitização fabril.',
      subs: [
        { name: 'Limpeza Industrial', items: ['Desengraxantes', 'Detergentes industriais', 'Equipamentos de limpeza'] }
      ]
    },
    {
      id: 'ferramentas',
      title: 'Ferramentas Manuais e Elétricas',
      description: 'Equipamentos para as equipes de manutenção.',
      subs: [
        { name: 'Manuais', items: ['Chaves de aperto', 'Alicates isolados', 'Jogos de soquetes'] },
        { name: 'Elétricas', items: ['Furadeiras de impacto', 'Esmerilhadeiras', 'Parafusadeiras a bateria'] }
      ]
    },
    {
      id: 'soldagem',
      title: 'Soldagem',
      description: 'Insumos e máquinas para processos de solda.',
      subs: [
        { name: 'Insumos', items: ['Eletrodos revestidos', 'Arame MIG/MAG', 'Varetas TIG'] },
        { name: 'Equipamentos', items: ['Inversoras de solda', 'Tochas', 'EPIs para soldador'] }
      ]
    },
    {
      id: 'hidrometros',
      title: 'Medidores de Vazão e Hidrômetros',
      description: 'Controle de fluidos e dosagem de precisão.',
      subs: [
        { name: 'Medição', items: ['Hidrômetros industriais', 'Medidores eletromagnéticos', 'Rotâmetros'] },
        { name: 'Dosagem', items: ['Bombas dosadoras', 'Dosadores volumétricos'] }
      ]
    }
  ];

  const catalogoNav = document.getElementById('catalogo-nav');
  const catalogoDisplay = document.getElementById('catalogo-display');

  function renderCategoryContent(categoryId) {
    const category = catalogData.find(c => c.id === categoryId);
    if (!category) return;

    let html = `
      <div class="cat-header">
        <h3>${category.title}</h3>
        <p style="color: var(--text-muted);">${category.description}</p>
      </div>
      <div class="cat-items-grid">
    `;

    category.subs.forEach(sub => {
      html += `
        <div class="cat-sub-card">
          <h5>${sub.name}</h5>
          <ul>
            ${sub.items.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      `;
    });

    html += `</div>`;
    catalogoDisplay.innerHTML = html;
  }

  function initCatalog() {
    if (!catalogoNav || !catalogoDisplay) return;

    catalogData.forEach((cat, index) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.className = `cat-btn ${index === 0 ? 'active' : ''}`;
      btn.textContent = cat.title;
      btn.dataset.id = cat.id;

      btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCategoryContent(cat.id);
      });

      li.appendChild(btn);
      catalogoNav.appendChild(li);
    });

    // Renderiza o primeiro
    renderCategoryContent(catalogData[0].id);
  }

  initCatalog();

});
