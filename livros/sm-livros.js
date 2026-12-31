/* Estante de livros do site (pedido do Alex, 30/dez/2026): todos os livros e workbooks que estão na Amazon, num lugar só.
   modo "pagina": a estante inteira, para a página /books. modo "faixa": as capas lado a lado, para a Home, com link para /books.
   Língua pelo endereço, como o sm-playbook. Textos e links nas três línguas moram aqui.
   Cada língua mostra a edição dela; quando ainda não existe, o botão leva à edição em inglês e a nota diz isso.
   Abaixo do botão, "Também em" lista as outras línguas que têm edição própria (b = 0 e ASIN diferente do botão): sai sozinho de B.
   Mudou um link ou saiu uma edição nova: trocar "a" (ASIN), "b" (rótulo do botão: 0 = comprar, 1 = em inglês) e "n" (nota) do livro, na língua. */
(function () {
  if (!window.customElements || customElements.get('sm-livros')) return;
  var R = 'https://alexopalmeira.github.io/residency/livros/', A = 'https://www.amazon.com/dp/';
  var T = {
    en: { fh: 'A shelf for those who plant, revitalize and lead churches.', fp: 'Five books and workbooks, written to be read, filled in and put into practice.', fb: 'See the books', fa: 'The five books and workbooks together', r: 'Books and workbooks', h: 'Everything in print, in one place.', p: 'Each book opens on Amazon, in the edition of your language when there is one.', bt: ['Buy on Amazon', 'On Amazon, in English'], tb: 'Also available in', todos: 'See all the books', pg: '/books', por: 'Alex Palmeira' },
    pt: { fh: 'Uma estante para quem planta, revitaliza e lidera igrejas.', fp: 'Cinco livros e workbooks, feitos para ler, escrever e pôr em prática.', fb: 'Ver os livros', fa: 'Os cinco livros e workbooks juntos', r: 'Livros e workbooks', h: 'Tudo o que está publicado, num lugar só.', p: 'Cada livro abre na Amazon, na edição da sua língua quando ela existe.', bt: ['Comprar na Amazon', 'Na Amazon, em inglês'], tb: 'Também em', todos: 'Ver todos os livros', pg: '/pt/books', por: 'Alex Palmeira' },
    es: { fh: 'Un estante para quienes plantan, revitalizan y lideran iglesias.', fp: 'Cinco libros y workbooks, hechos para leer, escribir y poner en práctica.', fb: 'Ver los libros', fa: 'Los cinco libros y workbooks juntos', r: 'Libros y workbooks', h: 'Todo lo publicado, en un solo lugar.', p: 'Cada libro se abre en Amazon, en la edición de su idioma cuando existe.', bt: ['Comprar en Amazon', 'En Amazon, en inglés'], tb: 'También en', todos: 'Ver todos los libros', pg: '/es/books', por: 'Alex Palmeira' }
  };
  var B = [
    { k: 'ordem', en: { g: 'The Order · Book 1', t: 'The Pedagogy of Order', s: 'How church government forms the people who decide.', a: 'B0HXDSVYWX', b: 0, n: 'Paperback and hardcover' },
      pt: { g: 'Série A Ordem · Livro 1', t: 'Escola de virtudes', s: 'Como a ordem da igreja forma as pessoas que decidem.', a: 'B0HXDSVYWX', b: 1, n: 'A edição em português sai em breve' },
      es: { g: 'Serie El Orden · Libro 1', t: 'La pedagogía del orden', s: 'Cómo el gobierno de la iglesia forma a las personas que deciden.', a: 'B0HXDSVYWX', b: 1, n: 'La edición en español sale pronto' } },
    { k: 'centro', en: { g: 'Adventist Missional Matrix', t: 'Who Is at the Center', s: 'The gospel’s orientation for a people waiting for Jesus to return.', a: 'B0HXCWX1RD', b: 0, n: 'Kindle edition' },
      pt: { g: 'Matriz Missional Adventista', t: 'Quem está no centro', s: 'A orientação do evangelho para um povo que espera a volta de Jesus.', a: 'B0HXG1TDPR', b: 0, n: 'Brochura, capa dura e Kindle' },
      es: { g: 'Matriz Misional Adventista', t: 'Quién está en el centro', s: 'La orientación del evangelio para un pueblo que espera el regreso de Jesús.', a: 'B0HXCWX1RD', b: 1, n: 'La edición en español sale pronto' } },
    { k: 'playbook', en: { g: 'Church Planting', t: 'Core Group Playbook', s: 'The conversations your core group needs to have to plant a church, one theme per meeting.', a: 'B0HYBLJ41W', b: 0, n: 'Kindle edition · with Sergio Quevedo' },
      pt: { g: 'Plantio de Igrejas', t: 'Playbook do Grupo Base', s: 'As conversas que o seu grupo base precisa ter para plantar uma igreja, um tema por encontro.', a: 'B0HYCB64DD', b: 0, n: 'Kindle · com Sergio Quevedo' },
      es: { g: 'Plantación de Iglesias', t: 'Playbook del Grupo Base', s: 'Las conversaciones que su grupo base necesita tener para plantar una iglesia, un tema por encuentro.', a: 'B0HYBLJ41W', b: 1, n: 'La edición en español sale pronto · con Sergio Quevedo' } },
    { k: 'plantio', en: { g: 'Church Planting', t: 'Church Planting Workbook', s: 'The workbook that goes with the residency. Module by module, you write the project of the new church.', a: 'B0CZHDHHGN', b: 0, n: 'Paperback' },
      pt: { g: 'Plantio de Igrejas', t: 'Workbook de Plantio de Igrejas', s: 'O workbook que acompanha a Residência. Módulo a módulo, você escreve o projeto da nova igreja.', a: 'B0DSKZB29R', b: 0, n: 'Brochura' },
      es: { g: 'Plantación de Iglesias', t: 'Workbook de Plantación de Iglesias', s: 'El workbook que acompaña la Residencia. Módulo a módulo, usted escribe el proyecto de la nueva iglesia.', a: 'B0DST7H39D', b: 0, n: 'Libro impreso' } },
    { k: 'revitalizacao', en: { g: 'Church Revitalization', t: 'Church Revitalization Workbook', s: 'The workbook that goes with the residency. Module by module, your team writes the plan for your church.', a: 'B0DS9TLLJP', b: 0, n: 'Paperback' },
      pt: { g: 'Revitalização de Igrejas', t: 'Workbook de Revitalização de Igrejas', s: 'O workbook que acompanha a Residência. Módulo a módulo, a sua equipe escreve o plano da sua igreja.', a: 'B0DWXXQ88H', b: 0, n: 'Brochura' },
      es: { g: 'Revitalización de Iglesias', t: 'Workbook de Revitalización de Iglesias', s: 'El workbook que acompaña la Residencia. Módulo a módulo, su equipo escribe el plan de su iglesia.', a: 'B0DXD1K76P', b: 0, n: 'Libro impreso' } }
  ];
  var NL = { en: 'English', pt: 'Português', es: 'Español' };
  var F = 'https://www.startmovements.com/_functions/';
  if (!document.getElementById('sm-trilhas-f')) {
    var f = document.createElement('style'); f.id = 'sm-trilhas-f';
    f.textContent = '@font-face{font-family:"SM Outfit";src:url(' + F + 'fontoutfit);font-weight:100 900;font-display:swap}@font-face{font-family:"SM Figtree";src:url(' + F + 'fontfigtree);font-weight:300 900;font-display:swap}';
    document.head.appendChild(f);
  }
  var O = '"SM Outfit",Outfit,sans-serif', G = '#0B7A4B';
  var CSS = ':host{display:block;container-type:inline-size;color:#1B1F1D;font:400 18px/1.5 "SM Figtree",Figtree,sans-serif}*{box-sizing:border-box;margin:0;padding:0}img{display:block;width:100%;height:auto}' +
    '.r{font:500 16px/1.4 ' + O + ';letter-spacing:.08em;text-transform:uppercase;color:' + G + '}h2{font:300 46px/1.2 ' + O + ';margin-top:10px;text-wrap:balance}.p{font-size:20px;margin-top:16px;max-width:640px}' +
    'a{color:' + G + ';font-weight:500;text-underline-offset:4px}a.c{display:inline-flex;align-items:center;justify-content:center;height:58px;min-width:260px;padding:0 28px;border-radius:29px;background:' + G + ';color:#fff;text-decoration:none;white-space:nowrap}a:focus-visible{outline:3px solid ' + G + ';outline-offset:4px;border-radius:6px}a.c:focus-visible{border-radius:29px}a:hover{color:#0F3D2E}a.c:hover{background:#0F3D2E;color:#fff}' +
    '.l{margin-top:48px;border-top:1px solid #C3CFC8}.i{display:grid;grid-template-columns:300px 1fr;gap:56px;align-items:center;padding:40px 0;border-bottom:1px solid #C3CFC8;min-height:336px}.i h3{font:300 36px/1.2 ' + O + ';margin-top:8px}.i .s{margin-top:12px;max-width:520px}.i .c{margin-top:24px}.n{font-size:16px;color:#55605A;margin-top:14px}.o{font-size:16px;margin-top:8px}.o a{margin:0 2px}' +
    '.g{display:grid;grid-template-columns:620px 1fr;gap:40px;align-items:center;min-height:361px}.g h2{font-size:36px;margin-top:10px}.g .p{font-size:18px}.g .c{margin-top:28px}.g img{transition:transform .5s ease}.g a:hover img{transform:translateY(-6px)}' +
    '@container (max-width:760px){h2{font-size:24px}.p{font-size:16px}.i{grid-template-columns:1fr;gap:20px;min-height:0}.i img{max-width:240px}.i h3{font-size:18px}.g{grid-template-columns:1fr;gap:24px}.g h2{font-size:24px}}';
  class Livros extends HTMLElement {
    connectedCallback() {
      if (this._r) return;
      this.style.display = 'block'; this.style.width = 'var(--custom-element-width, 100%)'; this.style.maxWidth = '100%';
      var m = location.pathname.match(/^\/(pt|es)(?=\/|$)/), lg = this.getAttribute('lang') || (m && m[1]) || (/^(pt|es)/.exec(document.documentElement.lang || '') || [])[1] || 'en';
      var k = lg in T ? lg : 'en', t = T[k], b = this.getAttribute('base') || R, md = this.getAttribute('modo') || (/books/.test(location.pathname) ? 'pagina' : 'faixa'), pg = this.getAttribute('pagina') || t.pg;
      var img = function (x, w) { return '<img src="' + b + x.k + '-' + k + '.webp" alt="' + x[k].t + '" width="1100" height="930" loading="lazy">'; };
      var outras = function (x, d) { var o = ['en', 'pt', 'es'].filter(function (j) { return j !== k && x[j].b === 0 && x[j].a !== d.a; }); return o.length ? '<p class="o">' + t.tb + ': ' + o.map(function (j) { return '<a href="' + A + x[j].a + '" target="_blank" rel="noopener" lang="' + j + '" title="' + x[j].t + '">' + NL[j] + '</a>'; }).join(' · ') + '</p>' : ''; };
      var h = '<style>' + CSS + '</style>';
      if (md === 'pagina') h += '<p class="r">' + t.r + '</p><h2>' + t.h + '</h2><p class="p">' + t.p + '</p><div class="l">' + B.map(function (x) { var d = x[k]; return '<div class="i">' + img(x) + '<div><p class="r">' + d.g + '</p><h3>' + d.t + '</h3><p class="s">' + d.s + '</p><a class="c" href="' + A + d.a + '" target="_blank" rel="noopener">' + t.bt[d.b] + '</a><p class="n">' + d.n + '</p>' + outras(x, d) + '</div></div>'; }).join('') + '</div>';
      else h += '<div class="g"><a href="' + pg + '" tabindex="-1" aria-hidden="true"><img src="' + b + 'grupo-b-' + k + '.webp" alt="' + t.fa + '" width="1612" height="857"></a><div><p class="r">' + t.r + '</p><h2>' + t.fh + '</h2><p class="p">' + t.fp + '</p><a class="c" href="' + pg + '">' + t.fb + '</a></div></div>';
      this._r = this.attachShadow({ mode: 'open' }); this._r.innerHTML = h;
    }
  }
  customElements.define('sm-livros', Livros);
})();
