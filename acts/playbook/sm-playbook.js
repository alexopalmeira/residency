/* Core Group Playbook no site (pedido do Alex, 30/dez/2026): mockup, resumo do livro, briefing em PDF e link da Amazon.
   Para /church-planting (arte "start") e /acts-residency (arte "discipulado": um acróstico por página). Língua pelo endereço, como o sm-pipeline. Textos nas três línguas moram aqui.
   Espanhol: o Kindle novo ainda não está na Amazon; quando estiver, preencher "amz" e "bt" e trocar "nota". */
(function () {
  if (!window.customElements || customElements.get('sm-playbook')) return;
  var R = 'https://alexopalmeira.github.io/residency/acts/playbook/', A = 'https://www.amazon.com/dp/';
  var L = {
    en: { r: 'Core Group Playbook', h: 'Gather the group. Open the book. Begin.', t: 'The conversations your core group needs to have to plant a church, one theme per meeting.',
      f: ['Scripture and questions to open the conversation', 'Diagrams that help the group see the idea', 'A challenge to put into practice'], nota: 'Kindle edition in English · Alex Palmeira and Sergio Quevedo',
      amz: A + 'B0HYBLJ41W', bt: 'Buy on Amazon', br: 'See the briefing (PDF)', pdf: 'Core-Group-Playbook_Briefing-EN.pdf', alt: ['Core Group Playbook: the cover and the book open at the church planting steps', 'Core Group Playbook: the cover and the book open at the discipleship plan'] },
    pt: { r: 'Playbook do Grupo Base', h: 'Reúna o grupo. Abra o livro. Comece.', t: 'As conversas que o seu grupo base precisa ter para plantar uma igreja, um tema por encontro.',
      f: ['Texto bíblico e perguntas para abrir a conversa', 'Diagramas que ajudam o grupo a ver a ideia', 'Um desafio para levar à prática'], nota: 'Kindle em português · Alex Palmeira e Sergio Quevedo',
      amz: A + 'B0HYCB64DD', bt: 'Comprar na Amazon', br: 'Ver o briefing (PDF)', pdf: 'Playbook-do-Grupo-Base_Briefing-PT.pdf', alt: ['Playbook do Grupo Base: a capa e o livro aberto nas etapas da plantação de igrejas', 'Playbook do Grupo Base: a capa e o livro aberto no plano de discipulado'] },
    es: { r: 'Playbook del Grupo Base', h: 'Reúna al grupo. Abra el libro. Comience.', t: 'Las conversaciones que su grupo base necesita tener para plantar una iglesia, un tema por encuentro.',
      f: ['Texto bíblico y preguntas para abrir la conversación', 'Diagramas que ayudan al grupo a ver la idea', 'Un desafío para llevar a la práctica'], nota: 'Pronto en Amazon, en español · Alex Palmeira y Sergio Quevedo',
      amz: '', bt: '', br: 'Ver el briefing (PDF)', pdf: 'Playbook-del-Grupo-Base_Briefing-ES.pdf', alt: ['Playbook del Grupo Base: la portada y el libro abierto en las etapas de la plantación de iglesias', 'Playbook del Grupo Base: la portada y el libro abierto en el plan de discipulado'] }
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
    'h2 span{white-space:nowrap}ul{list-style:none;margin-top:24px;border-top:1px solid #C3CFC8}li{padding:10px 0;border-bottom:1px solid #C3CFC8}.n{font-size:16px;color:#55605A;margin-top:16px}' +
    '.b{display:flex;align-items:center;gap:28px;margin-top:28px}a{color:' + G + ';font-weight:500;text-underline-offset:4px;white-space:nowrap}a.c{display:inline-flex;align-items:center;justify-content:center;height:58px;min-width:260px;padding:0 28px;border-radius:29px;background:' + G + ';color:#fff;text-decoration:none}a:focus-visible{outline:3px solid ' + G + ';outline-offset:4px;border-radius:6px}a.c:focus-visible{border-radius:29px}a:hover{color:#0F3D2E}a.c:hover{background:#0F3D2E;color:#fff}' +
    '@media(max-width:760px){.w{grid-template-columns:1fr;gap:28px}h2{font-size:24px}.t{font-size:16px}.b{flex-direction:column;align-items:flex-start}}';
  class Playbook extends HTMLElement {
    connectedCallback() {
      if (this._r) return;
      this.style.display = 'block'; this.style.width = 'var(--custom-element-width, 100%)'; this.style.maxWidth = '100%';
      var m = location.pathname.match(/^\/(pt|es)(?=\/|$)/), lg = this.getAttribute('lang') || (m && m[1]) || (/^(pt|es)/.exec(document.documentElement.lang || '') || [])[1] || 'en';
      var l = L[lg] || L.en, b = this.getAttribute('base') || R, k = lg in L ? lg : 'en', a = this.getAttribute('arte') || (/acts/.test(location.pathname) ? 'discipulado' : 'start');
      this._r = this.attachShadow({ mode: 'open' });
      this._r.innerHTML = '<style>' + CSS + '</style><div class="w"><img src="' + b + 'playbook-' + a + '-' + k + '.webp" alt="' + l.alt[a === 'start' ? 0 : 1] + '" width="1100" height="808"><div><p class="r">' + l.r + '</p><h2>' + l.h.replace(/[^.]+\./g, function (x) { return ' <span>' + x.trim() + '</span>'; }) + '</h2><p class="t">' + l.t + '</p><ul>' +
        l.f.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><div class="b">' +
        (l.amz ? '<a class="c" href="' + l.amz + '" target="_blank" rel="noopener">' + l.bt + '</a>' : '') + '<a' + (l.amz ? '' : ' class="c"') + ' href="' + b + l.pdf + '" target="_blank" rel="noopener">' + l.br + '</a></div><p class="n">' + l.nota + '</p></div></div>';
    }
  }
  customElements.define('sm-playbook', Playbook);
})();
