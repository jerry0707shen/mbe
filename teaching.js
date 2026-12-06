'use strict';
// Bundled static Chinese explanations are fetched lazily per subject and cached locally.
// Cloud fallback is used only when a bundled item is unavailable for an authenticated user.
window.MBETeaching = {
  states: new WeakMap(),
  pending: new WeakMap(),
  cache: new Map(),
  banks: new Map(),
  bankPending: new Map(),
  database: null,
  generation: -1,
  version: '20261205-1',
  cacheName: 'mbe-explanations-v1',
  get prefix() { return 'teaching:' + this.version + ':'; },

  hydrate(kv) {
    this.database = IDB.db || IDB.mem;
    this.generation = MBECloud.generation;
    this.cache.clear();
    this.states = new WeakMap();
    this.pending = new WeakMap();
    for (const [key, body] of Object.entries(kv)) {
      if (key.startsWith(this.prefix)) this.cache.set(key.slice(this.prefix.length), body);
    }
  },

  inScope() {
    return !!this.database && this.database === (IDB.db || IDB.mem) && this.generation === MBECloud.generation;
  },

  matches(q, body) {
    return body?.answer === q.ans && body?.knowledge && typeof body?.zh?.summary === 'string' && body.zh.options;
  },

  tone(t) {
    return ['accent', 'ok', 'bad', 'flag', 'muted'].includes(t) ? 'tone-' + t : 'tone-accent';
  },

  read(q) {
    const bundled = this.banks.get(q.code)?.[q.id];
    if (this.matches(q, bundled)) return { state: 'ready', body: bundled, source: 'bundled' };
    if (!this.inScope()) return null;
    const fp = MBESections.fingerprints.get(q.id);
    const saved = fp ? this.cache.get(fp) : null;
    if (this.matches(q, saved)) return { state: 'ready', body: saved, source: 'cloud' };
    const state = this.states.get(q);
    return state?.state === 'ready' && !this.matches(q, state.body) ? null : state;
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
      .replace(/\*([^\s*](?:[^*\n]*?[^\s*])?)\*/g, '<em>$1</em>');
  },

  paragraphs(items) {
    return (items || []).map(p => `<p>${this.safe(p)}</p>`).join('');
  },

  diagram(d) {
    if (!d || typeof d !== 'object') return '';
    const head = `<div class="diagram-head"><span class="diagram-tag">图解</span><span class="diagram-title">${this.safe(d.title || '')}</span>${d.subtitle ? `<span class="diagram-sub">${this.safe(d.subtitle)}</span>` : ''}</div>`;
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
      body = `<div class="diag-table-wrap"><table class="diag-table"><thead><tr>${d.headers.map(h => `<th scope="col">${this.safe(h)}</th>`).join('')}</tr></thead><tbody>${d.rows.map(r => `<tr class="${r.tone ? this.tone(r.tone) : ''}">${(r.cells || []).map(c => `<td>${this.safe(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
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

  compare(c) {
    if (!c || typeof c !== 'object' || !Array.isArray(c.points) || !c.points.length) return '';
    return `<aside class="compare-box" aria-label="关联对比">
      <div class="compare-kicker">关联对比 · 强化记忆</div>
      ${c.title ? `<div class="compare-title">${this.safe(c.title)}</div>` : ''}
      <ul>${c.points.map(p => `<li>${this.safe(p)}</li>`).join('')}</ul>
    </aside>`;
  },

  content(q, state) {
    if (state?.body) {
      const b = state.body, k = b.knowledge, chapter = MBESections.nodes.get(k.chapter_id), sub = MBESections.nodes.get(k.subsection_id), zh = b.zh;
      const diagHtml = this.diagram(zh.diagram);
      const cmpHtml = this.compare(zh.compare);
      return `<aside class="knowledge-box" aria-label="本题知识点"><div class="teaching-kicker">本题知识点</div><dl><div><dt>章节</dt><dd>${esc(chapter?.title || '待核对')}</dd></div><div><dt>子章节</dt><dd>${esc(sub?.title || '本章综合')}</dd></div><div><dt>子知识点</dt><dd>${(k.concepts || []).map(x => `<span class="concept-tag">${esc(x)}</span>`).join('')}</dd></div></dl></aside>
        <section class="chinese-analysis" lang="zh-CN" aria-label="中文解析">
          <h3>中文解析</h3>
          <h4>一句话概述</h4><p class="teaching-summary">${this.safe(zh.summary)}</p>
          <h4>适用规则</h4>${this.paragraphs(zh.rule)}
          <h4>本题如何适用</h4>${this.paragraphs(zh.application)}
          ${diagHtml}
          <h4>逐项解析</h4><div class="option-analysis">${'ABCD'.split('').map(letter => `<section class="analysis-choice ${letter === q.ans ? 'correct' : ''}"><h4>${letter} · ${letter === q.ans ? '正确' : '错误'}</h4><p>${this.safe(zh.options[letter])}</p></section>`).join('')}</div>
          ${cmpHtml}
          ${zh.flow?.length ? `<h4>判断路径</h4><ol class="rule-flow" aria-label="判断路径">${zh.flow.map(x => `<li>${this.safe(x)}</li>`).join('')}</ol>` : ''}
          <aside class="takeaway"><b>判断点</b><p>${this.safe(zh.takeaway)}</p></aside>
          <p class="small muted teaching-footnote">可结合上方知识点索引与伴读讲义对照复盘。</p>
        </section>`;
    }
    const messages = {
      signedout: '登录后可查看云端中文解析。',
      offline: '本机没有缓存这道题的中文解析。联网后可重试。',
      loading: '正在载入中文解析…',
      review: '本题的答案与内置解析不一致，可能已被手动修改，暂不显示解析。',
      reserved: '这道 NCBE 模考题暂未提供中文解析。',
      free_credit_limit: '这道题还没有保存的中文解析，目前无法生成。',
      cloud_bank_required: '请先将这份题库备份到云端，再载入中文解析。',
      answer_first: '作答记录尚未同步，请稍后重试。',
      error: '中文解析暂未载入，可以重试。'
    };
    const key = this.status(state);
    return `<div class="teaching-status" role="status"><p>${messages[key] || messages.error}</p>${key === 'review' && /[一-龥]/.test(state?.reason || '') ? `<p>${this.safe(state.reason)}</p>` : ''}${!['signedout', 'loading', 'reserved', 'review', 'free_credit_limit'].includes(key) ? `<button class="btn" type="button" data-teaching-retry="${esc(q.id)}">重新载入解析</button>` : ''}</div>`;
  },

  status(state) {
    return state?.state || (navigator.onLine ? 'loading' : 'offline');
  },

  mounted(q) {
    const el = document.querySelector('[data-teaching-view]');
    return el?.dataset.teachingView === q.id ? el : null;
  },

  panel(q) {
    const state = this.read(q);
    if (!state) setTimeout(() => { if (this.mounted(q)) this.ensure(q); }, 0);
    const source = q.ePages?.length && (BANK[q.code]?.hasPdf || MBECloud.user)
      ? '<div class="stack"><div><button type="button" class="btn" data-q="orig">查看 PDF 原页</button></div><div class="pages hide" id="origbox"></div></div>'
      : '';
    return `<section class="teaching" aria-label="题目解析" data-teaching-view="${esc(q.id)}">
      <div data-teaching-reference>${window.MBEReferences?.panel(q, state) || ''}</div>
      <div data-teaching-content>${this.content(q, state)}</div>
      ${source}
    </section>`;
  },

  paint(q) {
    const el = this.mounted(q);
    if (!el) return;
    const state = this.read(q);
    el.querySelector('[data-teaching-content]').innerHTML = this.content(q, state);
    if (state?.body) {
      const slot = el.querySelector('[data-teaching-reference]');
      const open = slot.querySelector('.reference-source')?.open;
      slot.innerHTML = window.MBEReferences?.panel(q, state) || '';
      if (open) { const details = slot.querySelector('.reference-source'); if (details) details.open = true; }
    }
  },

  async loadBank(code, force = false) {
    if (!code || !/^[A-Z]+$/.test(code)) return null;
    if (!force && this.banks.has(code)) return this.banks.get(code);
    if (this.bankPending.has(code)) return this.bankPending.get(code);
    const url = new URL(`./explanations/${code}.json?v=${encodeURIComponent(this.version)}`, location.href).href;
    const run = (async () => {
      try {
        let cache, saved;
        try {
          cache = await window.caches?.open(this.cacheName);
          if (!force && cache) saved = await cache.match(url);
        } catch (_) {}
        if (saved) {
          try {
            const data = await saved.json();
            if (data?.items && typeof data.items === 'object') {
              this.banks.set(code, data.items);
              return data.items;
            }
          } catch (_) {}
        }
        if (!navigator.onLine) return null;
        const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 30000);
        try {
          const r = await fetch(url, { signal: controller.signal, cache: force ? 'no-cache' : 'default' });
          if (!r.ok) return null;
          const copy = r.clone();
          const data = await r.json();
          if (!data?.items || typeof data.items !== 'object') return null;
          this.banks.set(code, data.items);
          if (cache) {
            cache.put(url, copy).catch(() => {});
            // Evict older versioned files for this subject.
            cache.keys().then(keys => {
              const pathNeedle = `/explanations/${code}.json`;
              for (const req of keys) {
                if (req.url !== url && req.url.includes(pathNeedle)) cache.delete(req).catch(() => {});
              }
            }).catch(() => {});
          }
          return data.items;
        } catch (_) {
          return null;
        } finally {
          clearTimeout(timer);
        }
      } finally {
        this.bankPending.delete(code);
      }
    })();
    this.bankPending.set(code, run);
    return run;
  },

  async ensure(q, retry = false) {
    if (Q.get(q.id) !== q) return;
    if (this.pending.has(q)) return this.pending.get(q);
    const prev = this.read(q);
    if (prev?.body || (prev && !retry)) return;
    const cloud = window.MBECloud, uid = cloud.user?.id, generation = cloud.generation, db = this.database;
    const valid = () => Q.get(q.id) === q && (!this.database || (this.database === db && cloud.user?.id === uid && cloud.generation === generation));
    const run = (async () => {
      try {
        this.states.set(q, { state: 'loading' });
        this.paint(q);

        // 1. Prefer bundled static explanation bank (works without login & offline once cached).
        const bankItems = await this.loadBank(q.code, retry);
        if (!valid()) return;
        const bundled = bankItems?.[q.id];
        if (bundled) {
          if (this.matches(q, bundled)) {
            this.states.set(q, { state: 'ready', body: bundled, source: 'bundled' });
            this.paint(q);
            return;
          }
          this.states.set(q, { state: 'review' });
          this.paint(q);
          return;
        }

        // 2. Fallback to IndexedDB cache / Supabase cloud function if bundled file isn't available.
        if (!this.inScope()) {
          this.states.set(q, { state: navigator.onLine ? 'error' : 'offline' });
          this.paint(q);
          return;
        }
        const hash = MBESections.fingerprints.get(q.id) || await MBESections.fingerprint(q);
        if (!valid()) return;
        const cacheKey = this.prefix + hash;
        const warmed = this.cache.get(hash);
        const cached = this.matches(q, warmed) ? warmed : await IDB.get('kv', cacheKey).catch(() => null);
        if (!valid()) return;
        if (this.matches(q, cached)) {
          this.cache.set(hash, cached);
          this.states.set(q, { state: 'ready', body: cached, source: 'cloud' });
          this.paint(q);
          return;
        }
        if (!uid) {
          this.states.set(q, { state: navigator.onLine ? 'error' : 'offline' });
          this.paint(q);
          return;
        }
        if (!navigator.onLine) {
          this.states.set(q, { state: 'offline' });
          this.paint(q);
          return;
        }
        const key = 'q_' + chunkOf(q.id), documentBody = docBody(key);
        if (documentBody) {
          const { error } = await cloud.client.rpc('mbe_save_document', { p_key: key, p_body: documentBody });
          if (error) throw new Error('answer_first');
        }
        if (!valid()) return;
        const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 130000);
        const { data, error } = await cloud.client.functions.invoke('mbe-teaching', { body: { qid: q.id }, signal: controller.signal }).finally(() => clearTimeout(timer));
        if (!valid()) return;
        let state = data;
        if (error) { let code = 'error'; try { const body = await error.context?.json(); code = body?.error || code; } catch {} throw new Error(code); }
        if (state?.state === 'busy') state = { state: 'error' };
        if (state?.state === 'ready' && !this.matches(q, state.body)) state = { state: 'review' };
        this.states.set(q, state || { state: 'error' });
        if (state?.state === 'ready') {
          this.cache.set(hash, state.body);
          await IDB.put('kv', cacheKey, state.body).catch(() => {});
        }
        if (valid()) this.paint(q);
      } catch (e) {
        if (!valid()) return;
        const allowed = ['free_credit_limit', 'cloud_bank_required', 'answer_first'];
        this.states.set(q, { state: allowed.includes(e.message) ? e.message : (navigator.onLine ? 'error' : 'offline') });
        this.paint(q);
      } finally {
        this.pending.delete(q);
      }
    })();
    this.pending.set(q, run);
    return run;
  }
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-teaching-retry]');
  if (!b) return;
  const q = Q.get(b.dataset.teachingRetry);
  if (q) MBETeaching.ensure(q, true);
});
