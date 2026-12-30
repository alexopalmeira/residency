/* Core Group Playbook no site (pedido do Alex, 30/dez/2026): mockup, resumo do livro, briefing em PDF e link da Amazon.
   Para /church-planting (arte "start") e /acts-residency (arte "discipulado": um acróstico por página). Língua pelo endereço, como o sm-pipeline. Textos nas três línguas moram aqui.
   Espanhol: o Kindle novo ainda não está na Amazon; quando estiver, preencher "amz" e "bt" e trocar "nota". */
(function () {
  if (!window.customElements || customElements.get('sm-playbook')) return;
  var R = 'https://alexopalmeira.github.io/residency/acts/playbook/', A = 'https://www.amazon.com/dp/';
  var L = {
    en: { r: 'The book for the core group', h: 'Core Group Playbook', t: 'A roadmap for planting churches with a multiplication mindset, in 24 themes for the core group of a new church plant.',
      f: [['24', 'themes in two parts'], ['7', 'moments in every meeting'], ['8', 'steps in every theme']], nota: 'Alex Palmeira and Sergio Quevedo · Kindle edition',
      amz: A + 'B0HYBLJ41W', bt: 'Buy on Amazon', br: 'Read the briefing', pdf: 'Core-Group-Playbook_Briefing-EN.pdf', alt: ['Core Group Playbook: the cover and the book open at the church planting steps', 'Core Group Playbook: the cover and the book open at the discipleship plan'] },
    pt: { r: 'O livro do grupo base', h: 'Playbook do Grupo Base', t: 'Um roteiro para plantar igrejas com mentalidade de multiplicação, em 24 temas para o grupo base de uma nova plantação.',
      f: [['24', 'temas em duas partes'], ['7', 'momentos em cada encontro'], ['8', 'passos em cada tema']], nota: 'Alex Palmeira e Sergio Quevedo · Edição Kindle',
      amz: A + 'B0HYCB64DD', bt: 'Comprar na Amazon', br: 'Ler o briefing', pdf: 'Playbook-do-Grupo-Base_Briefing-PT.pdf', alt: ['Playbook do Grupo Base: a capa e o livro aberto nas etapas da plantação de igrejas', 'Playbook do Grupo Base: a capa e o livro aberto no plano de discipulado'] },
    es: { r: 'El libro del grupo base', h: 'Playbook del Grupo Base', t: 'Una hoja de ruta para plantar iglesias con mentalidad de multiplicación, en 24 temas para el grupo base de una nueva plantación.',
      f: [['24', 'temas en dos partes'], ['7', 'momentos en cada encuentro'], ['8', 'pasos en cada tema']], nota: 'Alex Palmeira y Sergio Quevedo · Pronto en Amazon',
      amz: '', bt: '', br: 'Leer el briefing', pdf: 'Playbook-del-Grupo-Base_Briefing-ES.pdf', alt: ['Playbook del Grupo Base: la portada y el libro abierto en las etapas de la plantación de iglesias', 'Playbook del Grupo Base: la portada y el libro abierto en el plan de discipulado'] }
  };
  var F = 'https://www.startmovements.com/_functions/';
  if (!document.getElementById('sm-trilhas-f')) {
    var f = document.createElement('style'); f.id = 'sm-trilhas-f';
    f.textContent = '@font-face{font-family:"SM Outfit";src:url(' + F + 'fontoutfit);font-weight:100 900;font-display:swap}@font-face{font-family:"SM Figtree";src:url(' + F + 'fontfigtree);font-weight:300 900;font-display:swap}';
    document.head.appendChild(f);
  }
  var O = '"SM Outfit",Outfit,sans-serif', G = '#0B7A4B';
  var CSS = ':host{display:block;color:#1B1F1D;font:400 18px/1.5 "SM Figtree",Figtree,sans-serif}*{box-sizing:border-box;margin:0;padding:0}.w{display:grid;grid-template-columns:428px 1fr;gap:36px;align-items:center}img{display:block;width:100%;height:auto}' +
    '.r{font:500 16px/1.4 ' + O + ';letter-spacing:.08em;text-transform:uppercase;color:' + G + '}h2{font:300 46px/1.2 ' + O + ';margin-top:10px}.t{font-size:20px;margin-top:20px}' +
    'dl{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:28px;border-top:1px solid #C3CFC8;padding-top:20px}dt{font:300 36px/1.1 ' + O + ';color:' + G + '}dd{font-size:16px;line-height:1.4;margin-top:4px}.n{font-size:16px;margin-top:24px}' +
    '.b{display:flex;gap:16px;margin-top:28px}a{display:inline-flex;align-items:center;justify-content:center;height:58px;min-width:220px;padding:0 28px;border-radius:29px;border:2px solid ' + G + ';color:' + G + ';font-weight:500;text-decoration:none;white-space:nowrap}a.c{background:' + G + ';color:#fff}a:focus-visible{outline:3px solid ' + G + ';outline-offset:4px}a:hover{background:#0F3D2E;border-color:#0F3D2E;color:#fff}' +
    '@media(max-width:760px){.w{grid-template-columns:1fr;gap:28px}h2{font-size:24px}.t{font-size:16px}.b{flex-direction:column}}';
  class Playbook extends HTMLElement {
    connectedCallback() {
      if (this._r) return;
      this.style.display = 'block'; this.style.width = 'var(--custom-element-width, 100%)'; this.style.maxWidth = '100%';
      var m = location.pathname.match(/^\/(pt|es)(?=\/|$)/), lg = this.getAttribute('lang') || (m && m[1]) || (/^(pt|es)/.exec(document.documentElement.lang || '') || [])[1] || 'en';
      var l = L[lg] || L.en, b = this.getAttribute('base') || R, k = lg in L ? lg : 'en', a = this.getAttribute('arte') || (/acts/.test(location.pathname) ? 'discipulado' : 'start');
      this._r = this.attachShadow({ mode: 'open' });
      this._r.innerHTML = '<style>' + CSS + '</style><div class="w"><img src="' + b + 'playbook-' + a + '-' + k + '.webp" alt="' + l.alt[a === 'start' ? 0 : 1] + '" width="1100" height="808"><div><p class="r">' + l.r + '</p><h2>' + l.h + '</h2><p class="t">' + l.t + '</p><dl>' +
        l.f.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl><p class="n">' + l.nota + '</p><div class="b">' +
        (l.amz ? '<a class="c" href="' + l.amz + '" target="_blank" rel="noopener">' + l.bt + '</a>' : '') + '<a' + (l.amz ? '' : ' class="c"') + ' href="' + b + l.pdf + '" target="_blank" rel="noopener">' + l.br + '</a></div></div></div>';
    }
  }
  customElements.define('sm-playbook', Playbook);
})();
