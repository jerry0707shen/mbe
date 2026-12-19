'use strict';
// Shared by the quiz and study reader. Escape all text before applying inline emphasis.
window.MBEVisuals = (() => {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return {
  tone(t) {
    return ['accent', 'ok', 'bad', 'flag', 'muted'].includes(t) ? 'tone-' + t : 'tone-accent';
  },

  safe(s) {
    const norm = String(s ?? '')
      .replace(/"([^"]+)"/g, '“$1”')
      .replace(/(\p{L})'(?=\p{L})/gu, '$1’')
      .replace(/'([^']+)'/g, '‘$1’')
      .replace(/\{REF:[^|}]+\|([^}]+)\}/g, '$1');
    return esc(norm)
      .replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*((?:[^*\n]|\*(?!\*)[^*\n]+\*)+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^\s*](?:[^*\n]*?[^\s*])?)\*/g, '<em>$1</em>').replace(/\*+/g, '');
  },

  paragraphs(items) {
    return (items || []).map(p => `<p>${this.safe(p)}</p>`).join('');
  },

  diagram(d, inNotes = false) {
    if (!d || typeof d !== 'object') return '';
    const head = inNotes ? (d.subtitle ? `<div class="diagram-head"><span class="diagram-sub">${this.safe(d.subtitle)}</span></div>` : '') :
      `<div class="diagram-head"><span class="diagram-tag">图解</span><span class="diagram-title">${this.safe(d.title || '')}</span>${d.subtitle ? `<span class="diagram-sub">${this.safe(d.subtitle)}</span>` : ''}</div>`;
    let body = '';
    if (d.kind === 'relation' && Array.isArray(d.nodes) && Array.isArray(d.edges)) {
      const nodeMap = new Map(d.nodes.map(n => [n.id, n]));
      const nodesHtml = `<div class="diag-nodes">${d.nodes.map(n => `<div class="diag-node ${this.tone(n.tone)}"><strong>${this.safe(n.label)}</strong>${n.sub ? `<span>${this.safe(n.sub)}</span>` : ''}</div>`).join('')}</div>`;
      const edgesHtml = `<ol class="diag-edges">${d.edges.map(e => {
        const from = nodeMap.get(e.from), to = nodeMap.get(e.to);
        if (!from || !to) return '';
        const dashed = e.style === 'dashed' ? ' is-dashed' : '';
        return `<li class="diag-edge ${this.tone(e.tone)}${dashed}">
          <span class="diag-pill ${this.tone(from.tone)}">${this.safe(from.label)}</span>
          <span class="diag-link" aria-hidden="true"><span class="diag-line"></span><span class="diag-edge-text">${this.safe(e.label)}</span><span class="diag-line"></span><svg class="diag-arrow" width="12" height="12" viewBox="0 0 12 12"><path d="M2 2l6 4-6 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <span class="sr">指向（${this.safe(e.label)}）</span>
          <span class="diag-pill ${this.tone(to.tone)}">${this.safe(to.label)}</span>
        </li>`;
      }).join('')}</ol>`;
      body = nodesHtml + edgesHtml;
    } else if (d.kind === 'timeline' && Array.isArray(d.events)) {
      body = `<ol class="diag-timeline">${d.events.map(ev => `<li class="diag-event ${this.tone(ev.tone)}">
        <span class="diag-dot" aria-hidden="true"></span>
        <div class="diag-ev-head"><span class="diag-time">${this.safe(ev.time)}</span><strong class="diag-ev-label">${this.safe(ev.label)}</strong></div>
        ${ev.detail ? `<p class="diag-ev-detail">${this.safe(ev.detail)}</p>` : ''}
      </li>`).join('')}</ol>`;
    } else if (d.kind === 'matrix' && Array.isArray(d.headers) && Array.isArray(d.rows)) {
      body = `<div class="diag-table-wrap"><table class="diag-table${d.headers.length>2?' multi':''}"><thead><tr>${d.headers.map(h => `<th scope="col">${this.safe(h)}</th>`).join('')}</tr></thead><tbody>${d.rows.map(r => `<tr class="${r.tone ? this.tone(r.tone) : ''}">${(r.cells || []).map((c,i) => `<td data-label="${esc(String(d.headers[i] || '').replace(/\*/g,''))}">${this.safe(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    } else if (d.kind === 'tree' && Array.isArray(d.items)) {
      body = `<ul class="diag-tree">${d.items.map(it => {
        const depth = Math.max(0, Math.min(3, Number(it.depth) || 0));
        return `<li class="diag-tree-item ${this.tone(it.tone)}" style="--depth:${depth}">
          <div class="diag-tree-row"><strong>${this.safe(it.label)}</strong>${it.status ? `<span class="diag-badge ${this.tone(it.tone)}">${this.safe(it.status)}</span>` : ''}</div>
          ${it.detail ? `<p class="diag-tree-detail">${this.safe(it.detail)}</p>` : ''}
        </li>`;
      }).join('')}</ul>`;
    }
    if (!body) return '';
    const note = d.note ? `<figcaption class="diagram-note">${this.safe(d.note)}</figcaption>` : '';
    return `<figure class="diagram-card" aria-label="图解：${esc(d.title || '')}">${head}${body}${note}</figure>`;
  },

  compare(c, inNotes = false, showTitle = true) {
    if (!c || typeof c !== 'object' || !Array.isArray(c.points) || !c.points.length) return '';
    return `<aside class="compare-box" aria-label="关联对比">
      ${inNotes ? '' : '<div class="compare-kicker">关联对比</div>'}
      ${showTitle && c.title ? `<div class="compare-title">${this.safe(c.title)}</div>` : ''}
      <ul>${c.points.map(p => `<li>${this.safe(p)}</li>`).join('')}</ul>
    </aside>`;
  },

  };
})();
