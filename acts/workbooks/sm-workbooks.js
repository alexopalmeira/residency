/* Workbooks das Residências no site (pedido do Alex, 30/dez/2026): mockups e as duas edições, participante e facilitador.
   Para /church-planting (modo "plantio") e /church-revitalization (modo "revitalizacao"). Língua pelo endereço, como o sm-playbook. Textos nas três línguas moram aqui.
   Os workbooks novos ainda não estão na Amazon: quando um entrar, preencher "amz" (participante) e "amzf" (facilitador) da língua e da trilha; o botão aparece sozinho e a nota muda. */
(function () {
  if (!window.customElements || customElements.get('sm-workbooks')) return;
  var R = 'https://alexopalmeira.github.io/residency/acts/workbooks/';
  var L = {
    en: { bt: 'Buy on Amazon', bf: 'Facilitator edition on Amazon', breve: 'Coming soon on Amazon · Alex Palmeira', nota: 'Paperback on Amazon · Alex Palmeira', ep: 'Participant edition', ef: 'Facilitator edition',
      plantio: { r: 'Church Planting Workbook', h: 'From the call to a church that plants again.', t: 'The workbook that goes with the Church Planting Residency. Module by module, you write the project of the new church.',
        p: 'For the planter: diagrams, questions and room to write.', f: 'For those who lead a residency: a guide for each page, and the page already answered.', alt: ['Church Planting workbook: the cover and the book open', 'Church Planting workbook: participant and facilitator editions'], amz: '', amzf: '' },
      revitalizacao: { r: 'Church Revitalization Workbook', h: 'Until church and mission are one.', t: 'The workbook that goes with the Church Revitalization Residency. Module by module, your team writes the plan for your church.',
        p: 'For the revitalizer and the team: diagrams, questions and room to write.', f: 'For those who lead a residency: a guide for each page, and the page already answered.', alt: ['Church Revitalization workbook: the cover and the book open', 'Church Revitalization workbook: participant and facilitator editions'], amz: '', amzf: '' } },
    pt: { bt: 'Comprar na Amazon', bf: 'Edição do facilitador na Amazon', breve: 'Em breve na Amazon · Alex Palmeira', nota: 'Brochura na Amazon · Alex Palmeira', ep: 'Edição do participante', ef: 'Edição do facilitador',
      plantio: { r: 'Workbook de Plantio de Igrejas', h: 'Do chamado à igreja que planta de novo.', t: 'O workbook que acompanha a Residência de Plantio de Igrejas. Módulo a módulo, você escreve o projeto da nova igreja.',
        p: 'Para o plantador: diagramas, perguntas e espaço para escrever.', f: 'Para quem conduz uma Residência: o guia de cada página, e a página já respondida.', alt: ['Workbook de Plantio de Igrejas: a capa e o livro aberto', 'Workbook de Plantio de Igrejas: edições do participante e do facilitador'], amz: '', amzf: '' },
      revitalizacao: { r: 'Workbook de Revitalização de Igrejas', h: 'Até a igreja e a missão serem uma coisa só.', t: 'O workbook que acompanha a Residência de Revitalização de Igrejas. Módulo a módulo, a sua equipe escreve o plano da sua igreja.',
        p: 'Para o revitalizador e a equipe: diagramas, perguntas e espaço para escrever.', f: 'Para quem conduz uma Residência: o guia de cada página, e a página já respondida.', alt: ['Workbook de Revitalização de Igrejas: a capa e o livro aberto', 'Workbook de Revitalização de Igrejas: edições do participante e do facilitador'], amz: '', amzf: '' } },
    es: { bt: 'Comprar en Amazon', bf: 'Edición del facilitador en Amazon', breve: 'Pronto en Amazon · Alex Palmeira', nota: 'Libro impreso en Amazon · Alex Palmeira', ep: 'Edición del participante', ef: 'Edición del facilitador',
      plantio: { r: 'Workbook de Plantación de Iglesias', h: 'Del llamado a la iglesia que vuelve a plantar.', t: 'El workbook que acompaña la Residencia de Plantación de Iglesias. Módulo a módulo, usted escribe el proyecto de la nueva iglesia.',
        p: 'Para el plantador: diagramas, preguntas y espacio para escribir.', f: 'Para quien conduce una Residencia: la guía de cada página, y la página ya respondida.', alt: ['Workbook de Plantación de Iglesias: la portada y el libro abierto', 'Workbook de Plantación de Iglesias: ediciones del participante y del facilitador'], amz: '', amzf: '' },
      revitalizacao: { r: 'Workbook de Revitalización de Iglesias', h: 'Hasta que la iglesia y la misión sean una sola.', t: 'El workbook que acompaña la Residencia de Revitalización de Iglesias. Módulo a módulo, su equipo escribe el plan de su iglesia.',
        p: 'Para el revitalizador y el equipo: diagramas, preguntas y espacio para escribir.', f: 'Para quien conduce una Residencia: la guía de cada página, y la página ya respondida.', alt: ['Workbook de Revitalización de Iglesias: la portada y el libro abierto', 'Workbook de Revitalización de Iglesias: ediciones del participante y del facilitador'], amz: '', amzf: '' } }
  };
  var F = 'https://www.startmovements.com/_functions/';
  if (!document.getElementById('sm-trilhas-f')) {
    var f = document.createElement('style'); f.id = 'sm-trilhas-f';
    f.textContent = '@font-face{font-family:"SM Outfit";src:url(' + F + 'fontoutfit);font-weight:100 900;font-display:swap}@font-face{font-family:"SM Figtree";src:url(' + F + 'fontfigtree);font-weight:300 900;font-display:swap}';
    document.head.appendChild(f);
  }
  var O = '"SM Outfit",Outfit,sans-serif', G = '#0B7A4B';
  var CSS = ':host{display:block;color:#1B1F1D;font:400 18px/1.5 "SM Figtree",Figtree,sans-serif}*{box-sizing:border-box;margin:0;padding:0}img{display:block;width:100%;height:auto}' +
    '.w{display:grid;grid-template-columns:1fr 470px;gap:40px;align-items:center;min-height:426px}.r{font:500 16px/1.4 ' + O + ';letter-spacing:.08em;text-transform:uppercase;color:' + G + '}h2{font:300 46px/1.2 ' + O + ';margin-top:10px;text-wrap:balance}.t{font-size:20px;margin-top:20px}' +
    '.e{display:grid;grid-template-columns:300px 1fr 1fr;gap:40px;align-items:center;margin-top:56px;padding-top:40px;border-top:1px solid #C3CFC8}.e h3{font:400 24px/1.3 ' + O + '}.e p{margin-top:8px}' +
    '.b{display:flex;align-items:center;gap:28px;margin-top:28px}a{color:' + G + ';font-weight:500;text-underline-offset:4px}a.c{display:inline-flex;align-items:center;justify-content:center;height:58px;min-width:260px;padding:0 28px;border-radius:29px;background:' + G + ';color:#fff;text-decoration:none;white-space:nowrap}a:focus-visible{outline:3px solid ' + G + ';outline-offset:4px;border-radius:6px}a.c:focus-visible{border-radius:29px}a:hover{color:#0F3D2E}a.c:hover{background:#0F3D2E;color:#fff}' +
    '.n{font-size:16px;color:#55605A;margin-top:24px}.s{display:inline-block;font:500 16px/1 ' + O + ';letter-spacing:.06em;text-transform:uppercase;color:' + G + ';border:1px solid ' + G + ';border-radius:99px;padding:12px 22px;margin-top:28px}' +
    '@media(max-width:760px){.w{min-height:0}.w,.e{grid-template-columns:1fr;gap:24px}h2{font-size:24px}.t{font-size:16px}.e h3{font-size:18px}.b{flex-direction:column;align-items:flex-start}}';
  class Workbooks extends HTMLElement {
    connectedCallback() {
      if (this._r) return;
      this.style.display = 'block'; this.style.width = 'var(--custom-element-width, 100%)'; this.style.maxWidth = '100%';
      var m = location.pathname.match(/^\/(pt|es)(?=\/|$)/), lg = this.getAttribute('lang') || (m && m[1]) || (/^(pt|es)/.exec(document.documentElement.lang || '') || [])[1] || 'en';
      var k = lg in L ? lg : 'en', l = L[k], md = this.getAttribute('modo') || (/revital/.test(location.pathname) ? 'revitalizacao' : 'plantio'), d = l[md] || l.plantio, b = this.getAttribute('base') || R, p = md === 'revitalizacao' ? 'rev' : 'pla';
      var ac = d.amz ? '<div class="b"><a class="c" href="' + d.amz + '" target="_blank" rel="noopener">' + l.bt + '</a>' + (d.amzf ? '<a href="' + d.amzf + '" target="_blank" rel="noopener">' + l.bf + '</a>' : '') + '</div><p class="n">' + l.nota + '</p>' : '<p class="s">' + l.breve.split(' · ')[0] + '</p><p class="n">' + l.breve.split(' · ')[1] + '</p>';
      this._r = this.attachShadow({ mode: 'open' });
      this._r.innerHTML = '<style>' + CSS + '</style><div class="w"><div><p class="r">' + d.r + '</p><h2>' + d.h + '</h2><p class="t">' + d.t + '</p>' + ac + '</div><img src="' + b + p + '-aberto-' + k + '.webp" alt="' + d.alt[0] + '" width="1600" height="1078"></div>' +
        '<div class="e"><img src="' + b + p + '-dupla-' + k + '.webp" alt="' + d.alt[1] + '" width="1500" height="783"><div><h3>' + l.ep + '</h3><p>' + d.p + '</p></div><div><h3>' + l.ef + '</h3><p>' + d.f + '</p></div></div>';
    }
  }
  customElements.define('sm-workbooks', Workbooks);
})();
