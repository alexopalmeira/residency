/* Moldura responsiva dos assessments no site (17/dez/2026).
   Elemento <sm-assessment src="https://alexopalmeira.github.io/residency/..."> para o
   "Custom Element" do Wix: cria a moldura e a mantém da altura exata do conteúdo, que o
   player informa por postMessage ({type:'sm-height',height}). Repassa sm-step, sm-result e
   sm-height como eventos do próprio elemento (detail = a mensagem), para o código da página. */
(function () {
  if (!window.customElements || customElements.get('sm-assessment')) return;
  var BASE = 'https://alexopalmeira.github.io/residency/';
  var LOCAL = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);

  class SmAssessment extends HTMLElement {
    static get observedAttributes() { return ['src']; }

    connectedCallback() {
      this.style.display = 'block';
      /* o Wix deixa a caixa do Custom Element com largura automática; sem isto a moldura
         encolhe para 300 px no canto esquerdo (20/dez/2026). Usa a largura dada no editor. */
      this.style.width = 'var(--custom-element-width, 100%)';
      this.style.maxWidth = '100vw';
      this.style.boxSizing = 'border-box';
      if (!this._f) {
        var f = document.createElement('iframe');
        f.title = this.getAttribute('title') || 'Assessment';
        f.setAttribute('loading', 'eager');
        f.style.cssText = 'display:block;width:100%;border:0;background:transparent;height:' +
          (parseInt(this.getAttribute('min-height'), 10) || 480) + 'px';
        this._f = f;
        this.appendChild(f);
      }
      if (!this._on) {
        var me = this;
        this._on = function (e) { me._msg(e); };
        window.addEventListener('message', this._on);
      }
      this._load();
    }

    disconnectedCallback() {
      if (this._on) { window.removeEventListener('message', this._on); this._on = null; }
    }

    attributeChangedCallback() { this._load(); }

    _load() {
      var s = this.getAttribute('src');
      if (!s || !this._f) return;
      if (!LOCAL && s.indexOf(BASE) !== 0) return; /* só as páginas do repositório residency */
      if (this._src !== s) { this._src = s; this._f.src = s; }
    }

    _msg(e) {
      if (!this._f || e.source !== this._f.contentWindow) return;
      var d = e.data;
      if (!d || typeof d.type !== 'string' || d.type.indexOf('sm-') !== 0) return;
      if (d.type === 'sm-height') {
        var h = Math.round(Number(d.height)) || 0;
        if (h < 120) return;
        if (h > 30000) h = 30000;
        this._f.style.height = h + 'px';
        this.style.height = h + 'px';
        this.style.minHeight = h + 'px';
      }
      if (d.type === 'sm-step') {
        /* etapa nova: se o alto do formulário ficou fora da tela, volta até ele */
        var top = this.getBoundingClientRect().top;
        var off = parseInt(this.getAttribute('offset'), 10) || 110; /* menu fixo do site */
        if (top < 0) window.scrollTo({ top: window.pageYOffset + top - off, behavior: 'smooth' });
      }
      this.dispatchEvent(new CustomEvent(d.type, { detail: d, bubbles: true }));
    }
  }
  customElements.define('sm-assessment', SmAssessment);
})();
