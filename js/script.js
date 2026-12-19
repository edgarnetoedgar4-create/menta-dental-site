// =====================================================
// MENTA DENTAL - script.js (versão completa)
// =====================================================

// ---------- DIAGNÓSTICO (apaga este bloco quando tudo estiver bem) ----------
function avisoErro(msg) {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;padding:10px 16px;background:#c0392b;color:#fff;font:14px monospace;';
    d.textContent = 'ERRO: ' + msg;
    document.body.appendChild(d);
}

window.addEventListener('error', (e) => avisoErro(e.message + ' (linha ' + e.lineno + ')'));

function modulo(nome, fn, plano) {
    try {
        fn();
    } catch (e) {
        avisoErro(nome + ' → ' + e.message);
        if (plano) plano();
    }
}

const seloOk = document.createElement('div');
seloOk.textContent = 'JS ok ✔';
seloOk.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;padding:8px 14px;border-radius:20px;background:#27ae60;color:#fff;font:600 13px sans-serif;';
document.body.appendChild(seloOk);
setTimeout(() => seloOk.remove(), 3500);
// -----------------------------------------------------------------------------


// ===== 1. Animações ao rolar =====
modulo('Animações', () => {
    const itens = document.querySelectorAll('section:not(.hero) h2, section:not(.hero) p, section:not(.hero) .card');
    itens.forEach(el => el.classList.add('revelar'));

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15 });

    itens.forEach(el => observador.observe(el));
}, () => {
    document.querySelectorAll('.revelar').forEach(el => el.classList.add('visivel'));
});


// ===== 2. Números a contar =====
modulo('Números', () => {
    const contadores = document.querySelectorAll('.numero strong');

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (!entrada.isIntersecting) return;
            const el = entrada.target;
            const alvo = Number(el.dataset.alvo) || 0;
            const sufixo = el.dataset.sufixo || '+';
            const passo = Math.max(1, Math.ceil(alvo / 60));
            let atual = 0;
            const relogio = setInterval(() => {
                atual += passo;
                if (atual >= alvo) {
                    atual = alvo;
                    clearInterval(relogio);
                }
                el.textContent = atual + sufixo;
            }, 25);
            observador.unobserve(el);
        });
    }, { threshold: 0.5 });

    contadores.forEach(c => observador.observe(c));
});


// ===== 3. Carrossel de serviços =====
modulo('Carrossel de serviços', () => {
    const pista = document.querySelector('.pista');
    const dir = document.querySelector('.seta.dir');
    const esq = document.querySelector('.seta.esq');
    const primeiro = pista && pista.querySelector('.servico');
    if (!pista || !dir || !esq || !primeiro) return;

    const passo = () => primeiro.offsetWidth + 24;
    dir.addEventListener('click', () => pista.scrollBy({ left: passo(), behavior: 'smooth' }));
    esq.addEventListener('click', () => pista.scrollBy({ left: -passo(), behavior: 'smooth' }));
});


// ===== 4. Dentes interativos =====
modulo('Dentes interativos', () => {
    if (!document.getElementById('dentes')) return;

    const NS = 'http://www.w3.org/2000/svg';
    const card = document.getElementById('molarCard');
    let tipoAtual = 'incisivo';
    let parteAtual = 'esmalte';

    const infoDentes = {
        incisivo: {
            nome: 'O incisivo',
            qtd: '8 no total · 4 em cima e 4 em baixo',
            titulo: 'Incisivos',
            texto: 'São os dentes da frente, finos e com borda cortante. Servem para cortar os alimentos, como morder uma maçã ou um pão. Também ajudam na fala e dão forma ao sorriso.',
            dica: '💡 Não uses os dentes da frente para abrir embalagens ou partir objetos: podem lascar.'
        },
        canino: {
            nome: 'O canino',
            qtd: '4 no total · 2 em cima e 2 em baixo',
            titulo: 'Caninos',
            texto: 'Os dentes pontiagudos, ao lado dos incisivos. Rasgam e seguram os alimentos, como a carne. Têm a raiz mais comprida de todos e ajudam a guiar a mordida.',
            dica: '💡 Quem range os dentes à noite costuma desgastar as pontas dos caninos. Se é o teu caso, fala com o dentista.'
        },
        premolar: {
            nome: 'O pré-molar',
            qtd: '8 no total · 4 em cima e 4 em baixo',
            titulo: 'Pré-molares',
            texto: 'Ficam entre os caninos e os molares e têm duas pontas. Servem para amassar e partir os alimentos em pedaços mais pequenos.',
            dica: '💡 O fio dentário limpa os lados entre estes dentes, onde a escova não chega.'
        },
        molar: {
            nome: 'O molar',
            qtd: '12 no total · incluindo os sisos',
            titulo: 'Molares',
            texto: 'Os maiores e mais fortes. Moem e trituram os alimentos para facilitar a digestão. A superfície cheia de sulcos acumula restos de comida, por isso a cárie aparece muito aqui.',
            dica: '💡 Os selantes (um tratamento rápido) protegem os sulcos dos molares e ajudam a prevenir cáries.'
        }
    };

    const infoPartes = {
        esmalte: { titulo: 'Esmalte', texto: 'A camada de fora, branca e brilhante. É o tecido mais duro do corpo humano, mas não volta a crescer: se a cárie o fura, só o dentista pode reparar. Escovar com pasta com flúor ajuda a protegê-lo.' },
        dentina: { titulo: 'Dentina', texto: 'A camada por baixo do esmalte, mais macia e amarelada. Tem milhares de canais minúsculos ligados ao nervo, por isso, quando o esmalte desgasta, sentes sensibilidade ao frio e ao doce.' },
        polpa: { titulo: 'Polpa (o nervo)', texto: 'O coração do dente: nervo e vasos sanguíneos que o mantêm vivo. Quando a cárie chega aqui, surge a dor forte e pode ser preciso fazer um tratamento de canal.' },
        raizes: { titulo: 'Raízes', texto: '' },
        gengiva: { titulo: 'Gengiva', texto: 'O tecido que protege o colo e as raízes do dente. Gengivas saudáveis são rosadas e não sangram. Se sangram ao escovar, vale a pena marcar uma consulta.' }
    };

    const infoRaizes = {
        incisivo: 'Normalmente têm uma só raiz, comprida e firme, que prende o dente ao osso da mandíbula.',
        canino: 'Têm a raiz mais comprida de todos os dentes, o que os torna muito firmes para rasgar os alimentos.',
        premolar: 'Costumam ter uma raiz (alguns, sobretudo em cima, têm duas). Seguram o dente com firmeza ao amassar os alimentos.',
        molar: 'Têm duas a três raízes, por isso ficam muito firmes para aguentar a força da mastigação.'
    };

    const interior = {
        incisivo: {
            raizes: 'M 78 40 C 78 30 90 28 150 28 C 210 28 222 30 222 40 C 222 100 215 150 205 178 C 195 240 175 300 158 336 C 153 346 147 346 142 336 C 125 300 105 240 95 178 C 85 150 78 100 78 40 Z',
            esmalte: 'M 78 40 C 78 30 90 28 150 28 C 210 28 222 30 222 40 C 222 100 215 150 205 178 L 95 178 C 85 150 78 100 78 40 Z',
            dentina: 'M 92 48 C 92 44 105 44 150 44 C 195 44 208 44 208 48 C 208 100 202 148 194 178 L 106 178 C 98 148 92 100 92 48 Z',
            polpa: 'M 120 90 C 120 78 135 72 150 72 C 165 72 180 78 180 90 C 180 130 168 160 166 190 C 165 240 160 290 153 326 L 147 326 C 140 290 135 240 134 190 C 132 160 120 130 120 90 Z',
            gl: 'M 8 150 L 80 160 C 84 172 90 190 96 210 L 8 226 Z',
            gr: 'M 292 150 L 220 160 C 216 172 210 190 204 210 L 292 226 Z'
        },
        canino: {
            raizes: 'M 82 90 C 90 55 125 28 150 18 C 175 28 210 55 218 90 C 218 130 212 160 206 182 C 198 250 180 300 160 336 C 154 348 146 348 140 336 C 120 300 102 250 94 182 C 88 160 82 130 82 90 Z',
            esmalte: 'M 82 90 C 90 55 125 28 150 18 C 175 28 210 55 218 90 C 218 130 212 160 206 182 L 94 182 C 88 160 82 130 82 90 Z',
            dentina: 'M 98 96 C 104 68 130 46 150 38 C 170 46 196 68 202 96 C 202 130 198 160 194 182 L 106 182 C 102 160 98 130 98 96 Z',
            polpa: 'M 126 110 C 130 92 142 80 150 76 C 158 80 170 92 174 110 C 174 140 168 165 166 195 C 164 250 160 295 153 330 L 147 330 C 140 295 136 250 134 195 C 132 165 126 140 126 110 Z',
            gl: 'M 8 160 L 84 170 C 88 184 92 200 97 220 L 8 236 Z',
            gr: 'M 292 160 L 216 170 C 212 184 208 200 203 220 L 292 236 Z'
        },
        premolar: {
            raizes: 'M 85 90 C 85 50 100 30 118 30 C 132 30 140 50 150 52 C 160 50 168 30 182 30 C 200 30 215 50 215 90 C 215 130 208 160 202 182 C 195 240 178 300 160 335 C 154 346 146 346 140 335 C 122 300 105 240 98 182 C 92 160 85 130 85 90 Z',
            esmalte: 'M 85 90 C 85 50 100 30 118 30 C 132 30 140 50 150 52 C 160 50 168 30 182 30 C 200 30 215 50 215 90 C 215 130 208 160 202 182 L 98 182 C 92 160 85 130 85 90 Z',
            dentina: 'M 100 92 C 100 66 108 48 118 48 C 130 48 138 68 150 70 C 162 68 170 48 182 48 C 192 48 200 66 200 92 C 200 130 195 160 190 182 L 110 182 C 105 160 100 130 100 92 Z',
            polpa: 'M 124 100 C 128 88 140 84 150 90 C 160 84 172 88 176 100 C 176 135 168 160 166 190 C 164 240 160 290 152 322 L 148 322 C 140 290 136 240 134 190 C 132 160 124 135 124 100 Z',
            gl: 'M 8 156 L 90 164 C 94 176 97 196 102 214 L 8 232 Z',
            gr: 'M 292 156 L 210 164 C 206 176 203 196 198 214 L 292 232 Z'
        },
        molar: {
            raizes: 'M 50 120 C 50 50 70 30 95 32 C 115 34 120 52 150 52 C 180 52 185 34 205 32 C 230 30 250 50 250 120 C 250 150 235 160 232 185 C 228 230 215 300 190 330 C 178 345 168 330 166 305 C 162 270 158 220 150 195 C 142 220 138 270 134 305 C 132 330 122 345 110 330 C 85 300 72 230 68 185 C 65 160 50 150 50 120 Z',
            esmalte: 'M 50 120 C 50 50 70 30 95 32 C 115 34 120 52 150 52 C 180 52 185 34 205 32 C 230 30 250 50 250 120 C 250 150 240 158 236 172 L 64 172 C 60 158 50 150 50 120 Z',
            dentina: 'M 66 125 C 66 75 82 52 98 52 C 115 54 124 70 150 70 C 176 70 185 54 202 52 C 218 52 234 75 234 125 C 234 145 226 160 222 172 L 78 172 C 74 160 66 145 66 125 Z',
            polpa: 'M 100 125 C 100 98 122 92 150 92 C 178 92 200 98 200 125 C 200 148 186 160 182 185 C 180 230 182 280 186 318 L 180 318 C 172 280 166 240 160 205 L 150 195 L 140 205 C 134 240 128 280 120 318 L 114 318 C 118 280 120 230 118 185 C 114 160 100 148 100 125 Z',
            gl: 'M 8 150 L 62 160 C 66 176 70 194 76 212 L 8 224 Z',
            gr: 'M 292 150 L 238 160 C 234 176 230 194 224 212 L 292 224 Z'
        }
    };

    function montarSvg(d) {
        return `<svg viewBox="0 0 300 360" role="img" aria-label="Corte de um dente">
            <path class="parte" data-parte="raizes" fill="#e6cf9c" stroke="#c9b27a" stroke-width="1.5" d="${d.raizes}"/>
            <path class="parte" data-parte="esmalte" fill="#fbfdfc" stroke="#cfdcd8" stroke-width="1.5" d="${d.esmalte}"/>
            <path class="parte" data-parte="dentina" fill="#f3dfae" d="${d.dentina}"/>
            <path class="parte" data-parte="polpa" fill="#ef7f86" d="${d.polpa}"/>
            <path class="parte" data-parte="gengiva" fill="#f4a3a8" d="${d.gl}"/>
            <path class="parte" data-parte="gengiva" fill="#f4a3a8" d="${d.gr}"/>
        </svg>`;
    }

    function escolherParte(parte) {
        parteAtual = parte;
        const i = infoPartes[parte];
        document.querySelectorAll('#dSvg .parte').forEach(p => p.classList.toggle('ativo', p.dataset.parte === parte));
        document.querySelectorAll('#chipsPartes button').forEach(b => b.classList.toggle('ativo', b.dataset.parte === parte));
        document.getElementById('mTitulo').textContent = i.titulo;
        document.getElementById('mTexto').textContent = parte === 'raizes' ? infoRaizes[tipoAtual] : i.texto;
    }

    function renderDetalhe() {
        document.getElementById('dTitulo').textContent = infoDentes[tipoAtual].nome + ' por dentro';
        document.getElementById('dSvg').innerHTML = montarSvg(interior[tipoAtual]);
        document.querySelectorAll('#dSvg .parte').forEach(p =>
            p.addEventListener('click', () => escolherParte(p.dataset.parte)));
        escolherParte(parteAtual);
    }

    function escolherTipo(tipo, abrir = false) {
        tipoAtual = tipo;
        const i = infoDentes[tipo];
        document.querySelectorAll('.dente').forEach(d => d.classList.toggle('ativo', d.dataset.tipo === tipo));
        document.querySelectorAll('#chipsTipos button').forEach(b => b.classList.toggle('ativo', b.dataset.tipo === tipo));
        document.getElementById('pEtiqueta').textContent = i.qtd;
        document.getElementById('pTitulo').textContent = i.titulo;
        document.getElementById('pTexto').textContent = i.texto;
        document.getElementById('pDica').textContent = i.dica;

        const estavaFechado = card.hidden;
        if (abrir) card.hidden = false;
        if (!card.hidden) {
            renderDetalhe();
            if (abrir && estavaFechado) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    const medidas = [
        { tipo: 'incisivo', w: 50, h: 100 },
        { tipo: 'incisivo', w: 42, h: 96 },
        { tipo: 'canino', w: 44, h: 108 },
        { tipo: 'premolar', w: 44, h: 84 },
        { tipo: 'premolar', w: 44, h: 82 },
        { tipo: 'molar', w: 58, h: 72 },
        { tipo: 'molar', w: 56, h: 70 },
        { tipo: 'molar', w: 50, h: 64 }
    ];

    function formaDente(tipo, w, h) {
        if (tipo === 'incisivo') {
            return `M ${-w/2} 0 L ${w/2} 0 C ${w/2} ${h*0.5} ${w*0.45} ${h*0.9} ${w*0.38} ${h} L ${-w*0.38} ${h} C ${-w*0.45} ${h*0.9} ${-w/2} ${h*0.5} ${-w/2} 0 Z`;
        }
        if (tipo === 'canino') {
            return `M ${-w/2} 0 L ${w/2} 0 C ${w/2} ${h*0.5} ${w*0.35} ${h*0.8} 0 ${h} C ${-w*0.35} ${h*0.8} ${-w/2} ${h*0.5} ${-w/2} 0 Z`;
        }
        if (tipo === 'premolar') {
            return `M ${-w/2} 0 L ${w/2} 0 C ${w/2} ${h*0.6} ${w*0.48} ${h*0.88} ${w*0.3} ${h} Q ${w*0.14} ${h*0.9} 0 ${h*0.84} Q ${-w*0.14} ${h*0.9} ${-w*0.3} ${h} C ${-w*0.48} ${h*0.88} ${-w/2} ${h*0.6} ${-w/2} 0 Z`;
        }
        return `M ${-w/2} 0 L ${w/2} 0 C ${w/2} ${h*0.6} ${w*0.5} ${h*0.9} ${w*0.38} ${h} Q ${w*0.27} ${h*0.88} ${w*0.15} ${h} Q 0 ${h*0.86} ${-w*0.15} ${h} Q ${-w*0.27} ${h*0.88} ${-w*0.38} ${h} C ${-w*0.5} ${h*0.9} ${-w/2} ${h*0.6} ${-w/2} 0 Z`;
    }

    // Desenhar a arcada
    const grupo = document.getElementById('dentesGrupo');
    [-1, 1].forEach(lado => {
        let corrido = 1;
        medidas.forEach(m => {
            const dx = lado * (corrido + m.w / 2);
            const x = 450 + dx;
            const y = 70 - 0.00035 * dx * dx;
            const angulo = -Math.atan(0.0007 * dx) * 180 / Math.PI;

            const g = document.createElementNS(NS, 'g');
            g.setAttribute('class', 'dente');
            g.dataset.tipo = m.tipo;
            g.setAttribute('transform', `translate(${x} ${y}) rotate(${angulo})`);

            const p = document.createElementNS(NS, 'path');
            p.setAttribute('d', formaDente(m.tipo, m.w, m.h));
            g.appendChild(p);

            g.addEventListener('click', () => escolherTipo(m.tipo, true));

            grupo.appendChild(g);
            corrido += m.w + 2;
        });
    });

    // Gengiva por cima do topo dos dentes
    const pontosGengiva = [];
    for (let dx = -410; dx <= 410; dx += 20) {
        pontosGengiva.push([450 + dx, 78 - 0.00035 * dx * dx]);
    }
    const dGengiva = `M ${pontosGengiva[0][0]} -40 ` +
        pontosGengiva.map(p => `L ${p[0]} ${p[1]}`).join(' ') +
        ` L ${pontosGengiva[pontosGengiva.length - 1][0]} -40 Z`;
    document.getElementById('gengivaArcada').setAttribute('d', dGengiva);

    // Eventos
    document.querySelectorAll('#chipsTipos button').forEach(b =>
        b.addEventListener('click', () => escolherTipo(b.dataset.tipo)));
    document.querySelectorAll('#chipsPartes button').forEach(b =>
        b.addEventListener('click', () => escolherParte(b.dataset.parte)));
    document.getElementById('btnDetalhe').addEventListener('click', () => escolherTipo(tipoAtual, true));
    document.getElementById('fecharDetalhe').addEventListener('click', () => { card.hidden = true; });

    escolherTipo('incisivo');
});


// ===== 5. Formulário de marcação → WhatsApp =====
modulo('Formulário', () => {
    const form = document.getElementById('formMarcacao');
    if (!form) return;

    const NUMERO = '244900000000';   // <-- troca pelo número real da clínica

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = document.getElementById('fNome').value.trim();
        const tel = document.getElementById('fTel').value.trim();
        const servico = document.getElementById('fServico').value;
        const msg = document.getElementById('fMsg').value.trim();
        let texto = `Olá! Sou ${nome}. Gostaria de marcar uma consulta (${servico}). O meu contacto: ${tel}.`;
        if (msg) texto += ` Mensagem: ${msg}`;
        window.open('https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(texto), '_blank');
    });
});


// ===== 6. Carrossel automático de cuidados =====
modulo('Carrossel de cuidados', () => {
    const slider = document.getElementById('cuidadosSlider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.slide');
    const barra = slider.querySelector('.barra-prog');
    const pontos = slider.querySelector('.pontos');
    if (!slides.length || !barra || !pontos) return;

    let atual = 0;

    slides.forEach((_, i) => {
        const b = document.createElement('button');
        b.setAttribute('aria-label', 'Dica ' + (i + 1));
        b.addEventListener('click', () => ir(i));
        pontos.appendChild(b);
    });

    function ir(i) {
        atual = (i + slides.length) % slides.length;
        slides.forEach((s, n) => s.classList.toggle('ativo', n === atual));
        pontos.querySelectorAll('button').forEach((b, n) => b.classList.toggle('ativo', n === atual));
        barra.style.animation = 'none';
        void barra.offsetWidth;
        barra.style.animation = '';
    }

    barra.addEventListener('animationend', () => ir(atual + 1));
    ir(0);
});


// ===== 7. Menu do telemóvel =====
modulo('Menu do telemóvel', () => {
    const btn = document.getElementById('menuBtn');
    const nav = document.querySelector('header nav');
    if (!btn || !nav) return;

    const fechar = () => {
        nav.classList.remove('aberto');
        btn.classList.remove('aberto');
        btn.setAttribute('aria-expanded', 'false');
    };

    btn.addEventListener('click', () => {
        const aberto = nav.classList.toggle('aberto');
        btn.classList.toggle('aberto', aberto);
        btn.setAttribute('aria-expanded', String(aberto));
    });

    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', fechar));
});