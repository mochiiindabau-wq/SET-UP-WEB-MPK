(() => {
  'use strict';

  const RAW = window.MPK_CONFIG;
  if (!RAW) return;

  // V12: config.js is the single source of truth.
  // Legacy V11 browser overrides are removed so editing config.js always works.
  const SOURCE = RAW;
  try { localStorage.removeItem('mpk-editable-data-v11'); } catch (_) {}

  // V15: BPH dibuat dinamis. Jumlah/jabatan BPH tidak lagi dikunci
  // menjadi Wakil Ketua, Sekretaris, Bendahara. Data leadership adalah
  // sumber struktur, sedangkan members menyimpan detail profil.
  const members = Array.isArray(SOURCE.members) ? SOURCE.members : [];
  const isPlaceholder = (value) => /^\s*\[.*\]\s*$/.test(String(value || '')) || !String(value || '').trim();
  const pick = (memberValue, configValue) => !isPlaceholder(memberValue) ? memberValue : configValue;
  const normalizeId = (value, prefix, index) => String(value || '').trim() || `${prefix}-${index+1}`;
  const memberById = (id) => members.find(m => String(m?.id || '').trim() === String(id || '').trim());
  const memberByName = (name) => members.find(m => String(m?.name || '').trim().toLowerCase() === String(name || '').trim().toLowerCase());
  const configuredChairman = SOURCE.leadership?.chairman || {};
  const rawOfficers = Array.isArray(SOURCE.leadership?.officers) ? SOURCE.leadership.officers : [];
  const officerObject = (o,i) => {
    if (Array.isArray(o)) return {id:`bph-${i+1}`, role:o[0] || '', name:o[1] || '', initials:o[2] || '', photo:o[3] || '', cls:o[4] || '', division:o[5] || 'Harian', motto:o[6] || ''};
    return { id: normalizeId(o?.id, 'bph', i), ...(o || {}) };
  };
  const chairmanId = 'chairman';
  const chairmanMember = memberById(chairmanId) || memberByName(configuredChairman.name) || memberByName('[Nama Ketua Umum]');
  const normalizedChairman = {
    ...configuredChairman,
    id: chairmanId,
    name: pick(chairmanMember?.name, configuredChairman.name || 'Ketua Umum'),
    role: pick(chairmanMember?.role, configuredChairman.role || 'Ketua Umum'),
    photo: pick(chairmanMember?.photo, configuredChairman.photo || ''),
    photoMode: chairmanMember?.photoMode || configuredChairman.photoMode || 'cover',
    cls: chairmanMember?.cls || configuredChairman.cls || '',
    division: chairmanMember?.division || configuredChairman.division || 'Harian',
    motto: chairmanMember?.motto || configuredChairman.motto || ''
  };
  const normalizedOfficers = rawOfficers.map((raw,i) => {
    const o = officerObject(raw,i);
    const member = memberById(o.id) || memberByName(o.name);
    return {
      ...o,
      id: o.id,
      role: pick(member?.role, o.role || 'BPH'),
      name: pick(member?.name, o.name || 'Nama Pengurus'),
      photo: pick(member?.photo, o.photo || ''),
      photoMode: member?.photoMode || o.photoMode || 'cover',
      cls: member?.cls || o.cls || '',
      division: member?.division || o.division || 'Harian',
      motto: member?.motto || o.motto || ''
    };
  });
  const C = { ...SOURCE, members };
  // Logo memakai satu sumber yang sama seperti gambar lain: path/URL langsung dari config.js.
  // Properti lama tetap didukung agar konfigurasi lain tidak rusak.
  C.logos = {
    mpk: SOURCE.logos?.mpk || SOURCE.site?.logo || '',
    school: SOURCE.logos?.school || SOURCE.site?.schoolLogo || ''
  };
  C.site = { ...(SOURCE.site || {}), logo: C.logos.mpk, schoolLogo: C.logos.school };
  C.leadership = { ...(SOURCE.leadership || {}), chairman: normalizedChairman, officers: normalizedOfficers };
  if (chairmanMember && (!isPlaceholder(chairmanMember.name) || chairmanMember.photo)) {
    C.leader = { ...(C.leader || {}), name: pick(chairmanMember.name, C.leader?.name), role: pick(chairmanMember.role, C.leader?.role), photo: pick(chairmanMember.photo, C.leader?.photo), photoMode: chairmanMember?.photoMode || C.leader?.photoMode || 'cover' };
  }

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = (v = '') => String(v).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
  const assetUrl = (value) => {
    const raw = String(value || '').trim();
    if (!raw || /^(data:|blob:|https?:|#)/i.test(raw)) return raw;
    return raw + (raw.includes('?') ? '&' : '?') + 'v=' + Date.now();
  };

  const initials = name => String(name).replace(/[\[\]]/g, '').split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase() || 'MPK';
  const normalizePhotoMode = mode => {
    const allowed = ['cover','contain','top','center','bottom'];
    const value = String(mode || '').trim().toLowerCase();
    return allowed.includes(value) ? value : 'cover';
  };
  const photoMarkup = (person, extra='') => {
    const name = person?.name || 'Pengurus MPK';
    const photo = String(person?.photo || '').trim();
    const mode = normalizePhotoMode(person?.photoMode);
    const transparent = /\.(png|webp|avif)(?:[?#].*)?$/i.test(photo);
    return `<span class="photo-frame ${extra} ${photo ? 'has-photo' : 'is-fallback'} ${transparent ? 'transparent-photo' : ''} photo-mode-${mode}" data-photo-mode="${mode}" data-remove-white="${C.media?.removeWhiteBackground !== false ? 'true' : 'false'}"><span class="photo-media"><span class="photo-initials">${esc(initials(name))}</span>${photo ? `<img src="${esc(assetUrl(photo))}" alt="${esc(name)}" loading="lazy" decoding="async" onerror="this.remove();this.closest('.photo-frame').classList.add('is-fallback')">` : ''}</span></span>`;
  };
  const nl = text => esc(text).replace(/\n/g, '<br>');

  document.title = C.site.name;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.content = C.site.description;

  // ---------------- THEME ----------------
  const savedTheme = localStorage.getItem('mpk-theme');
  const preferred = savedTheme || C.site.theme || 'system';
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  function resolvedTheme(theme) { return theme === 'system' ? (systemDark.matches ? 'dark' : 'light') : theme; }
  function applyTheme(theme, save = true) {
    const resolved = resolvedTheme(theme);
    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.dataset.themePreference = theme;
    if (save) localStorage.setItem('mpk-theme', theme);
    const dark = resolved === 'dark';
    const icon = $('#themeIcon');
    const label = $('#themeLabel');
    const toggle = $('#themeToggle');
    if (icon) icon.textContent = dark ? '☀' : '☾';
    if (label) label.textContent = dark ? 'Terang' : 'Gelap';
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.setAttribute('aria-label', dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
      toggle.dataset.theme = resolved;
    }
    const themeColor = $('#themeColor');
    if (themeColor) themeColor.setAttribute('content', dark ? '#07101f' : '#061A3A');
  }
  applyTheme(preferred, false);
  $('#themeToggle')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
  systemDark.addEventListener?.('change', () => {
    if ((localStorage.getItem('mpk-theme') || C.site.theme) === 'system') applyTheme('system', false);
  });

  // ---------------- NAVBAR ----------------
  $('#brand').innerHTML = `<img src="${esc(assetUrl(C.site.logo))}" alt="Logo ${esc(C.site.name)}"><span><strong>${esc(C.site.name)}</strong><small>${esc(C.site.tagline)}</small></span>`;
  const navItems = [
    ['Beranda','#beranda'],['Tentang Kami','#tentang'],['Struktur','#struktur'],['Visi & Misi','#visi'],['Program Kerja','#program'],['Aspirasi Siswa','#aspirasi'],['Kegiatan','#kegiatan'],['Dokumentasi','#dokumentasi'],['Kontak','#kontak']
  ];
  $('#navMenu').innerHTML = navItems.map(([label,href])=>`<a href="${href}">${label}</a>`).join('');

  const hero = C.hero;
  $('#heroContent').innerHTML = `
    <span class="eyebrow">${esc(hero.eyebrow)}</span>
    <h1>${esc(hero.title)}<br><em>${esc(hero.accentTitle)}</em></h1>
    <p>${esc(hero.description)}</p>
    <div class="hero-actions">
      <a class="btn btn-gold" href="${esc(hero.primaryButton.href)}">${esc(hero.primaryButton.label)} <span>→</span></a>
      <a class="btn btn-outline" href="${esc(hero.secondaryButton.href)}">${esc(hero.secondaryButton.label)} <span>→</span></a>
    </div>`;
  $('#heroVisual').innerHTML = `
    <div class="orb"></div>
    <div class="logo-stage"><span class="scanline" aria-hidden="true"></span><img src="${esc(assetUrl(hero.visualImage || C.site.logo))}" alt="${esc(C.site.name)}"></div>
    ${hero.stats.map((s,i)=>`<div class="floating-stat stat-${['a','b','c'][i] || 'a'}"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}`;

  // Ringkasan statistik: tampilkan nilai dari config.js langsung.
  // Jangan memulai dari 0 karena jika observer/animasi gagal, UI akan tetap 0.
  const formatStatValue = s => {
    const value = s?.value ?? '';
    const suffix = s?.suffix ?? '';
    return `${esc(value)}${esc(suffix)}`;
  };
  $('#statsGrid').innerHTML = C.stats.map(s => `<div class="stat-box"><b>${formatStatValue(s)}</b><span>${esc(s.label)}</span></div>`).join('');

  $('#aboutContent').innerHTML = `
    <div class="section-heading reveal"><span class="eyebrow blue">${esc(C.about.eyebrow)}</span><h2>${esc(C.about.title)} <em>${esc(C.about.accentTitle)}</em></h2></div>
    <div class="about-grid"><div class="about-copy reveal"><p class="lead">${esc(C.about.lead)}</p><p>${esc(C.about.description)}</p><a class="btn btn-blue" href="${esc(C.about.button.href)}">${esc(C.about.button.label)} →</a></div>
    <div class="feature-grid">${C.about.features.map(f=>`<article class="feature-card reveal"><i>${esc(f[0])}</i><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p></article>`).join('')}</div></div>`;

  const leader = C.leader;
  const leaderPhotoMode = normalizePhotoMode(leader.photoMode);
  $('#leaderContent').innerHTML = `
    <div class="leader-photo photo-mode-${leaderPhotoMode} ${leader.photo && /\.(png|webp|avif)(?:[?#].*)?$/i.test(String(leader.photo)) ? 'transparent-photo' : ''} reveal" data-photo-mode="${leaderPhotoMode}" data-remove-white="${C.media?.removeWhiteBackground !== false ? 'true' : 'false'}"><div class="photo-media">${leader.photo ? `<img src="${esc(assetUrl(leader.photo))}" alt="${esc(leader.name)}" loading="eager" decoding="async">` : `<div class="photo-placeholder">FOTO<br>KETUA UMUM</div>`}</div></div>
    <div class="leader-copy reveal"><span class="eyebrow blue">${esc(leader.eyebrow)}</span><h2>${esc(leader.name)}</h2><p class="gold-text">${esc(leader.role)} · Periode ${esc(C.site.period)}</p><blockquote>“${esc(leader.quote)}”</blockquote><p>${esc(leader.message)}</p><div class="signature">${esc(leader.signature)}</div></div>`;

  $('#visionContent').innerHTML = `
    <div class="section-heading reveal"><span class="eyebrow">${esc(C.vision.eyebrow)}</span><h2>${esc(C.vision.title)} <em>${esc(C.vision.accentTitle)}</em></h2></div>
    <div class="vision-layout"><div class="vision-card reveal"><span>VISI</span><h3>${esc(C.vision.statement)}</h3></div><div class="mission-list">${C.vision.missions.map((m,i)=>`<div class="mission reveal"><b>${String(i+1).padStart(2,'0')}</b><div><h3>${esc(m[0])}</h3><p>${esc(m[1])}</p></div></div>`).join('')}</div></div>`;

  const commissionEntries = Object.entries(C.commissions);
  $('#structureContent').innerHTML = `
    <div class="section-heading reveal"><span class="eyebrow blue">KEPENGURUSAN</span><h2>Struktur <em>Organisasi</em></h2><p>${esc(C.leadership.note)}</p></div>
    <div class="org-chart reveal"><div class="org-level"><button class="person-card featured" data-person-id="${esc(C.leadership.chairman.id)}">${photoMarkup(C.leadership.chairman, 'org-photo')}<b>${esc(C.leadership.chairman.role)}</b><small>${esc(C.leadership.chairman.name)}</small></button></div><div class="connector"></div>
    <div class="org-level two">${C.leadership.officers.map(o=>`<button class="person-card" data-person-id="${esc(o.id)}">${photoMarkup({name:o.name, photo:o.photo}, 'org-photo')}<b>${esc(o.role)}</b><small>${esc(o.name)}</small></button>`).join('')}</div><div class="connector"></div>
    <div class="org-level three">${commissionEntries.map(([name,d])=>`<button class="person-card" data-commission="${esc(name)}"><span class="avatar">${esc(d.letter)}</span><b>${esc(name)}</b><small>${esc(d.title)}</small></button>`).join('')}</div></div>
    <div class="commission-grid">${commissionEntries.map(([name,d])=>`<button class="commission-card reveal" type="button" data-commission="${esc(name)}"><span class="commission-letter">${esc(d.letter)}</span><div><small>${esc(name).toUpperCase()}</small><h3>${esc(d.title)}</h3><p>${esc(d.description)}</p><ul>${d.tasks.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><span class="commission-open">Lihat anggota →</span></div></button>`).join('')}</div>`;

  $('#membersContent').innerHTML = `<div class="section-heading reveal"><span class="eyebrow blue">PENGURUS</span><h2>Kenali <em>Pengurus MPK</em></h2><p>Telusuri struktur pengurus berdasarkan peran dan komisi.</p></div><div class="member-tools reveal"><div class="member-search-wrap"><span>⌕</span><input id="memberSearch" type="search" placeholder="Cari nama pengurus..." aria-label="Cari nama pengurus"></div><div class="filters" id="memberFilters"><button class="active" data-filter="Semua">Semua</button><button data-filter="BPH">BPH</button><button data-filter="Semua Komisi">Semua Komisi</button></div></div><div class="commission-subfilters" id="commissionSubfilters" hidden>${commissionEntries.map(([name])=>`<button data-commission-filter="${esc(name)}">${esc(name)}</button>`).join('')}</div><div class="member-grid" id="memberGrid"></div>`;

  // ---------------- ASPIRASI SISWA ----------------
  const aspiration = C.aspirations || {};
  const aspirationRoot = $('#aspirationContent');
  if (aspirationRoot && aspiration.enabled !== false) {
    const endpoint = String(aspiration.endpoint || '').trim();
    const categories = aspiration.categories || ['Saran','Kritik','Ide Kegiatan','Fasilitas','Lainnya'];
    aspirationRoot.innerHTML = `
      <div class="aspiration-shell">
        <div class="section-heading aspiration-heading reveal">
          <span class="eyebrow blue">OPEN CHANNEL / ASPIRASI</span>
          <h2>${esc(aspiration.title || 'Aspirasi Siswa')}</h2>
          <p>${esc(aspiration.description || '')}</p>
        </div>
        <div class="aspiration-layout">
          <aside class="aspiration-info reveal">
            <div class="aspiration-topline"><span class="aspiration-mark">04</span><span class="aspiration-label">OPEN CHANNEL</span></div>
            <h3>Didengar.<br><em>Dipertimbangkan.</em></h3>
            <p>${esc(aspiration.note || 'Sampaikan aspirasi dengan sopan, jelas, dan langsung pada hal yang ingin diperbaiki.')}</p>
            <div class="aspiration-points">
              <div><strong>01</strong><span>Bebas menyampaikan saran dan kritik</span></div>
              <div><strong>02</strong><span>Nama dan kelas boleh dikosongkan</span></div>
              <div><strong>03</strong><span>Gunakan bahasa yang santun dan jelas</span></div>
            </div>
            <div class="aspiration-note"><span>↗</span><p>Aspirasi dikumpulkan sebagai bahan evaluasi dan pertimbangan MPK.</p></div>
          </aside>
          <div class="aspiration-form-wrap reveal">
            <div class="aspiration-form-head"><div><span>MESSAGE / 01</span><h3>Tell us what matters.</h3></div><span class="aspiration-private">ANONIM TERSEDIA</span></div>
            <form class="aspiration-form" id="aspirationForm">
              <input type="hidden" name="_subject" value="Aspirasi Siswa — MPK SMAN 4 Kota Serang">
              <input type="text" name="_gotcha" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
              <div class="form-row">
                <label>Nama <small>opsional</small><input name="nama" type="text" maxlength="80" placeholder="Nama kamu"></label>
                <label>Kelas <small>opsional</small><input name="kelas" type="text" maxlength="30" placeholder="Contoh: XI IPA 2"></label>
              </div>
              <label>Jenis aspirasi
                <select name="kategori" required>${categories.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select>
              </label>
              <label>Aspirasi kamu
                <textarea id="aspirationMessage" name="pesan" rows="6" maxlength="1000" required placeholder="Ceritakan apa yang ingin kamu sampaikan..."></textarea>
                <div class="aspiration-counter"><span>Minimal sampaikan dengan jelas dan sopan.</span><b id="aspirationCount">0 / 1000</b></div>
              </label>
              <div class="aspiration-form-bottom">
                <small id="aspirationStatus"><span class="status-dot"></span> Tidak perlu login untuk mengirim.</small>
                <button class="btn btn-blue aspiration-submit" type="submit"><span>Kirim Aspirasi</span><i>↗</i></button>
              </div>
            </form>
          </div>
        </div>
      </div>`;
    const form = $('#aspirationForm');
    const message = $('#aspirationMessage');
    const counter = $('#aspirationCount');
    message?.addEventListener('input', () => { if(counter) counter.textContent = `${message.value.length} / 1000`; });
    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('#aspirationStatus');
      const button = form.querySelector('button[type="submit"]');
      if (!endpoint || endpoint.includes('ISI_ENDPOINT_FORMPREE')) {
        status.textContent = 'Form belum terhubung. Isi endpoint Formspree di config.js terlebih dahulu.';
        status.className = 'form-error';
        return;
      }
      button.disabled = true;
      button.querySelector('span').textContent = 'Mengirim...';
      status.textContent = 'Mengirim aspirasi...';
      status.className = '';
      try {
        const response = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });
        if (!response.ok) throw new Error('submit_failed');
        form.reset();
        if(counter) counter.textContent = '0 / 1000';
        status.textContent = 'Aspirasi berhasil dikirim. Terima kasih sudah bersuara.';
        status.className = 'form-success';
      } catch {
        status.textContent = 'Aspirasi belum terkirim. Coba lagi beberapa saat.';
        status.className = 'form-error';
      } finally {
        button.disabled = false;
        button.querySelector('span').textContent = 'Kirim Aspirasi';
      }
    });
  } else if (aspirationRoot) {
    aspirationRoot.remove();
  }

  $('#programContent').innerHTML = `<div class="section-heading reveal"><span class="eyebrow">PROGRAM</span><h2>Program Kerja <em>MPK</em></h2></div><div class="program-grid" id="programGrid"></div>`;
  $('#agendaContent').innerHTML = `<div class="section-heading reveal"><span class="eyebrow blue">AGENDA</span><h2>Kegiatan <em>MPK</em></h2></div><div class="agenda-grid">${C.agenda.map(a=>`<button class="agenda-card reveal" type="button"><span>${esc(a[0])}</span><div><small>AGENDA</small><h3>${esc(a[1])}</h3><p>${esc(a[2])}</p></div></button>`).join('')}</div>`;
  $('#galleryContent').innerHTML = `<div class="section-heading reveal"><span class="eyebrow blue">DOKUMENTASI</span><h2>Dokumentasi <em>Kegiatan</em></h2></div><div class="gallery-grid">${C.gallery.map(g=>`<div class="gallery-item ${esc(g[2])} reveal">${g[1] ? `<img src="${esc(g[1])}" alt="${esc(g[0].replace(/\\n/g,' '))}">` : `<div class="gallery-placeholder">${nl(g[0])}</div>`}</div>`).join('')}</div>`;
  $('#relationContent').innerHTML = `<div class="section-heading reveal"><span class="eyebrow blue">KOLABORASI</span><h2>Hubungan <em>MPK & OSIS</em></h2></div><div class="flow reveal">${C.relation.map((r,i)=>`${i ? '<i>↓</i>' : ''}<span class="${r==='MPK'||r==='OSIS'?'flow-strong':''}">${esc(r)}</span>`).join('')}</div>`;
  $('#faqContent').innerHTML = `<div class="section-heading reveal"><span class="eyebrow blue">FAQ</span><h2>Pertanyaan <em>Umum</em></h2></div><div class="faq-list">${C.faq.map(f=>`<details class="reveal"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div>`;

  $('#footerContent').innerHTML = `<div class="footer-main"><div class="footer-brand"><img src="${esc(assetUrl(C.site.logo))}" alt="Logo ${esc(C.site.name)}"><h3>${esc(C.site.name)}</h3><p>${esc(C.site.tagline)}</p></div><div><h4>Navigasi</h4>${navItems.slice(1,5).map(n=>`<a href="${n[1]}">${esc(n[0])}</a>`).join('')}</div><div><h4>Kontak</h4><p>${esc(C.contact.school)}</p><p>${esc(C.contact.address)}</p><p>${esc(C.contact.email)}</p></div><div><h4>Media Sosial</h4><a href="${esc(C.contact.instagram)}" target="_blank" rel="noopener">Instagram</a><a href="${esc(C.contact.tiktok)}" target="_blank" rel="noopener">TikTok</a><a href="${esc(C.contact.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></div></div><div class="footer-bottom"><span>${esc(C.footer.copyright)}</span><strong>“${esc(C.footer.quote)}”</strong></div>`;

  // ---------------- PORTRAIT CUTOUT ----------------
  // IMPORTANT: If the source PNG/WebP already contains real alpha transparency,
  // keep it untouched. Older versions reprocessed transparent files and could
  // turn clean transparent portraits into images with visible white areas.
  const applyPortraitCutout = (root = document) => {
    if (C.media?.removeWhiteBackground === false) return;
    const imgs = $$('[data-remove-white="true"] img', root);
    imgs.forEach(img => {
      if (img.dataset.cutoutBound) return;
      img.dataset.cutoutBound='1';
      const run=()=>{
        if(!img.naturalWidth||!img.naturalHeight||img.dataset.cutoutDone)return;
        const frame=img.closest('.photo-frame,.leader-photo'); if(!frame)return;
        try{
          const c=document.createElement('canvas');
          c.width=img.naturalWidth; c.height=img.naturalHeight;
          const x=c.getContext('2d',{willReadFrequently:true});
          x.clearRect(0,0,c.width,c.height);
          x.drawImage(img,0,0);
          const im=x.getImageData(0,0,c.width,c.height),d=im.data,w=c.width,h=c.height,n=w*h;

          // Detect genuine alpha first. If the PNG is already transparent,
          // do NOT touch its pixels at all; this preserves hair, clothing,
          // shadows and soft anti-aliased edges exactly as authored.
          let transparentPixels=0, edgePixels=0;
          const edge=(px,py)=>{
            const a=d[(py*w+px)*4+3];
            edgePixels++; if(a<245) transparentPixels++;
          };
          const stride=Math.max(1,Math.floor(Math.min(w,h)/70));
          for(let px=0;px<w;px+=stride){edge(px,0);edge(px,h-1)}
          for(let py=stride;py<h-stride;py+=stride){edge(0,py);edge(w-1,py)}

          if(transparentPixels>0 && transparentPixels/Math.max(1,edgePixels)>0.015){
            // Keep native alpha. The CSS below handles the transparent frame.
            img.classList.add('native-transparent-photo');
            img.dataset.cutoutDone='1';
            return;
          }

          // Opaque source: remove only edge-connected near-white background.
          // This intentionally does not remove white clothing inside the person.
          const seen=new Uint8Array(n),q=new Int32Array(n);
          let head=0,tail=0;
          const samples=[];
          const addSample=(px,py)=>{
            const i=(py*w+px)*4;
            if(d[i+3]>12) samples.push([d[i],d[i+1],d[i+2]]);
          };
          const band=Math.max(2,Math.round(Math.min(w,h)*.025));
          for(let px=0;px<w;px+=stride)for(let py=0;py<band;py++){addSample(px,py);addSample(px,h-1-py)}
          for(let py=band;py<h-band;py+=stride)for(let px=0;px<band;px++){addSample(px,py);addSample(w-1-px,py)}
          const ref=samples.length?samples.reduce((a,v)=>[a[0]+v[0],a[1]+v[1],a[2]+v[2]],[0,0,0]).map(v=>v/samples.length):[250,250,250];
          const dist=(r,g,b)=>Math.hypot(r-ref[0],g-ref[1],b-ref[2]);
          const luminance=(r,g,b)=>(r+g+b)/3;
          const saturation=(r,g,b)=>{const M=Math.max(r,g,b),m=Math.min(r,g,b);return M?(M-m)/M:0};
          const nearWhite=i=>{
            const r=d[i],g=d[i+1],b=d[i+2],a=d[i+3];
            if(a<8)return true;
            const L=luminance(r,g,b),S=saturation(r,g,b);
            // Adaptive: bright + low saturation or very close to edge background.
            return (L>=210 && S<.28 && dist(r,g,b)<105) || (L>=235 && dist(r,g,b)<145);
          };
          const push=(px,py)=>{
            if(px<0||px>=w||py<0||py>=h)return;
            const k=py*w+px;
            if(!seen[k] && nearWhite(k*4)){seen[k]=1;q[tail++]=k;}
          };
          for(let px=0;px<w;px++){push(px,0);push(px,h-1)}
          for(let py=1;py<h-1;py++){push(0,py);push(w-1,py)}
          while(head<tail){
            const k=q[head++],px=k%w,py=(k-px)/w;
            d[k*4+3]=0;
            push(px-1,py);push(px+1,py);push(px,py-1);push(px,py+1);
          }

          // Soften only the immediate remaining light fringe around the cutout.
          for(let py=1;py<h-1;py++)for(let px=1;px<w-1;px++){
            const k=py*w+px,i=k*4;
            if(!d[i+3])continue;
            let nearCut=false;
            for(let oy=-1;oy<=1&&!nearCut;oy++)for(let ox=-1;ox<=1;ox++){
              if(!ox&&!oy)continue;
              if(seen[(py+oy)*w+(px+ox)]){nearCut=true;break}
            }
            if(nearCut && luminance(d[i],d[i+1],d[i+2])>205 && saturation(d[i],d[i+1],d[i+2])<.3){
              d[i+3]=Math.min(d[i+3],95);
            }
          }
          x.putImageData(im,0,0);
          c.dataset.cutoutCanvas='1';
          c.setAttribute('role','img');
          c.setAttribute('aria-label',img.alt||'Foto pengurus');
          img.replaceWith(c);
          frame.classList.add('cutout-ready');
        }catch(e){
          // If processing fails, leave the original image untouched.
        } finally { img.dataset.cutoutDone='1'; }
      };
      if(img.complete)requestAnimationFrame(run);else img.addEventListener('load',run,{once:true});
    });
  };

  // ---------------- DYNAMIC CARDS ----------------
  const bindCardMotion = (root = document) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer:fine)').matches) return;
    $$('.member-card,.commission-card,.feature-card,.program-card,.agenda-card,.trans-card,.stat-box', root).forEach(card => {
      if (card.dataset.motionBound) return;
      card.dataset.motionBound = '1';
      let targetX = 0, targetY = 0, currentX = 0, currentY = 0, targetLift = 0, currentLift = 0, raf = 0;
      const tick = () => {
        currentX += (targetX - currentX) * .18;
        currentY += (targetY - currentY) * .18;
        currentLift += (targetLift - currentLift) * .16;
        card.style.setProperty('--rx', `${currentY * -4.2}deg`);
        card.style.setProperty('--ry', `${currentX * 5.2}deg`);
        card.style.setProperty('--lift', `${currentLift}px`);
        if (Math.abs(targetX-currentX)>.01 || Math.abs(targetY-currentY)>.01 || Math.abs(targetLift-currentLift)>.01) raf=requestAnimationFrame(tick); else raf=0;
      };
      card.addEventListener('pointerenter', () => { targetLift = -8; if (!raf) raf=requestAnimationFrame(tick); }, {passive:true});
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        targetX = (e.clientX - r.left) / Math.max(1,r.width) - .5;
        targetY = (e.clientY - r.top) / Math.max(1,r.height) - .5;
        card.style.setProperty('--mx', `${(targetX+.5)*100}%`);
        card.style.setProperty('--my', `${(targetY+.5)*100}%`);
        if (!raf) raf=requestAnimationFrame(tick);
      }, {passive:true});
      card.addEventListener('pointerleave', () => {
        targetX = 0; targetY = 0; targetLift = 0;
        card.style.setProperty('--mx','50%'); card.style.setProperty('--my','50%');
        if (!raf) raf=requestAnimationFrame(tick);
      }, {passive:true});
    });
  };

  const memberGrid = $('#memberGrid');
  let currentFilter = 'Semua';
  let currentCommission = '';
  function renderMembers() {
    if (!memberGrid) return;
    const q = ($('#memberSearch')?.value || '').trim().toLowerCase();
    const filtered = (C.members || []).filter(m => {
      const division = String(m.division || '').trim();
      const isBph = division.toLowerCase() === 'harian' || /ketua|wakil|sekretaris|bendahara/i.test(String(m.role || ''));
      const isCommission = /^komisi\b/i.test(division);
      let groupMatch = true;
      if (currentFilter === 'BPH') groupMatch = isBph;
      if (currentFilter === 'Semua Komisi') groupMatch = isCommission;
      const commissionMatch = currentFilter === 'Semua Komisi' && currentCommission ? division.toLowerCase() === currentCommission.toLowerCase() : true;
      const searchMatch = [m.name,m.role,m.cls,division].some(v => String(v).toLowerCase().includes(q));
      return groupMatch && commissionMatch && searchMatch;
    });
    memberGrid.innerHTML = filtered.length ? filtered.map((m,i) => `
      <article class="member-card reveal motion-visible" style="--i:${i}">
        ${photoMarkup(m, 'member-photo')}
        <div class="member-card-body">
          <span class="member-index">${String(i+1).padStart(2,'0')}</span>
          <h3>${esc(m.name)}</h3><p>${esc(m.role)} · ${esc(m.cls)}</p><p class="member-division">${esc(m.division)}</p>
          <button type="button" data-member-id="${esc(m.id)}">Lihat Profil <span>↗</span></button>
        </div>
      </article>`).join('') : '<p class="empty-state">Tidak ada pengurus yang cocok dengan pencarian.</p>';
    bindCardMotion(memberGrid);
    applyPortraitCutout(memberGrid);
  }
  renderMembers();
  $('#memberSearch')?.addEventListener('input', renderMembers);
  $$('#memberFilters button').forEach(btn => btn.addEventListener('click', () => {
    $$('#memberFilters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter || 'Semua';
    currentCommission = '';
    const sub = $('#commissionSubfilters');
    if (sub) sub.hidden = currentFilter !== 'Semua Komisi';
    $$('#commissionSubfilters button').forEach(b => b.classList.remove('active'));
    renderMembers();
  }));
  $$('#commissionSubfilters button').forEach(btn => btn.addEventListener('click', () => {
    $$('#commissionSubfilters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCommission = btn.dataset.commissionFilter || '';
    renderMembers();
  }));

  $('#programGrid').innerHTML = (C.programs || []).map(([title,tag,desc,progress]) => `
    <article class="program-card reveal" data-progress="${Math.min(100,Math.max(0,Number(progress)||0))}">
      <span class="tag">${esc(String(tag).toUpperCase())}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p>
      <div class="status"><span>${progress>=70?'🟢 Selesai/Proses':'🔵 Sedang Berjalan'}</span><b>${Number(progress)||0}%</b></div>
      <div class="mini-progress"><span></span></div>
    </article>`).join('');

  // ---------------- MODALS ----------------
  function showModal(html) {
    const content = $('#personModalContent');
    const modal = $('#personModal');
    if (!content || !modal) return;
    content.innerHTML = html;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.add('modal-open');
    const card = $('#personModal .modal-card');
    if (card) card.scrollTop = 0;
    requestAnimationFrame(() => $('#personModal .modal-close')?.focus());
  }
  function closeModal() {
    const modal = $('#personModal');
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
    document.body.classList.remove('modal-open');
  }
  // Resolve profile data from the same records used by the organization cards.
  // This prevents a stale/placeholder name in leadership from opening an empty profile.
  function profileRecord(id) {
    const target = String(id || '').trim();
    const members = Array.isArray(C.members) ? C.members : [];
    const exact = members.find(m => String(m.id || '').trim() === target);
    if (exact) return { ...exact };
    const chairman = C.leadership?.chairman || {};
    if (chairman.id === target) return {name:chairman.name,role:chairman.role,cls:chairman.cls||'-',division:chairman.division||'Harian',photo:chairman.photo||'',motto:chairman.motto||''};
    const officer = (C.leadership?.officers || []).find(o => String(o?.id || '').trim() === target);
    if (officer) return {name:officer.name,role:officer.role||'-',cls:officer.cls||'-',division:officer.division||'Harian',photo:officer.photo||'',motto:officer.motto||''};
    return {name:'Pengurus MPK',role:'-',cls:'-',division:'-',photo:'',motto:''};
  }

  function openPerson(id) {
    const person = profileRecord(id);
    showModal(`<div class="profile-modal"><div class="profile-photo-wrap">${photoMarkup(person, 'profile-photo')}</div><div class="profile-copy"><span class="eyebrow blue">PROFIL PENGURUS</span><h3>${esc(person.name)}</h3><div class="profile-meta"><span><b>Jabatan</b>${esc(person.role || '-')}</span><span><b>Kelas</b>${esc(person.cls || '-')}</span><span><b>Bidang</b>${esc(person.division || '-')}</span></div><blockquote>“${esc(person.motto || '[Motto anggota]')}”</blockquote></div></div>`);
  }
  function openCommission(name) {
    const data = C.commissions?.[name];
    if (!data) return;
    const people = (C.members || []).filter(m => String(m.division||'').trim().toLowerCase() === String(name).trim().toLowerCase());
    const list = people.map((p,i) => `<button class="commission-member" type="button" data-member-id="${esc(p.id)}"><span class="commission-photo">${photoMarkup(p, 'commission-photo-frame')}</span><span class="commission-member-copy"><b>${esc(p.name)}</b><small>${esc(p.role)} · ${esc(p.cls)}</small></span><strong>↗</strong></button>`).join('');
    showModal(`<div class="commission-modal-head"><span class="commission-letter big">${esc(data.letter)}</span><div><span class="eyebrow blue">${esc(name.toUpperCase())}</span><h3>${esc(data.title)}</h3><p>${esc(data.description)}</p></div></div><div class="commission-member-list"><div class="modal-section-label">ANGGOTA KOMISI · ${people.length}</div><div class="commission-member-grid">${list || '<p class="empty-state">Belum ada data anggota.</p>'}</div></div>`);
  }
  // Delegated click handling keeps profile buttons working after the member grid
  // or commission modal is re-rendered. The old code listened for [data-member],
  // while the actual buttons use [data-member-id], so clicks were silently ignored.
  document.addEventListener('click', e => {
    const commission = e.target.closest('[data-commission]');
    if (commission) { openCommission(commission.dataset.commission); return; }

    const member = e.target.closest('[data-member-id]');
    if (member) { openPerson(member.dataset.memberId); return; }


    const person = e.target.closest('[data-person-id]');
    if (person) openPerson(person.dataset.personId);
  });

  $('[data-close]')?.addEventListener('click', closeModal);
  $('#personModal')?.addEventListener('click', e => { if (e.target === $('#personModal')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ---------------- NAVIGATION ----------------
  const navbar = $('#navbar'), nav = $('#navMenu'), menuToggle = $('#menuToggle');
  function closeNav(){
    nav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded','false');
    if (menuToggle) menuToggle.textContent='☰';
  }
  menuToggle?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded',String(!!open));
    menuToggle.textContent = open ? '×' : '☰';
  });
  window.addEventListener('resize', () => { if (innerWidth > 900) closeNav(); });

  function goToHash(href) {
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    closeNav();
    const y = target.getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo({top:Math.max(0,y), behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    if (document.querySelector(href)) { e.preventDefault(); goToHash(href); }
  });

  // ---------------- MOTION ENGINE (NO GSAP / NO LENIS) ----------------
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer:fine)').matches;
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);

  if (!reduceMotion && finePointer) {
    let raf = 0, px = 50, py = 50;
    window.addEventListener('pointermove', e => {
      px = e.clientX / Math.max(1, innerWidth) * 100;
      py = e.clientY / Math.max(1, innerHeight) * 100;
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        document.documentElement.style.setProperty('--cursor-x', `${px}%`);
        document.documentElement.style.setProperty('--cursor-y', `${py}%`);
      });
    }, {passive:true});
  }
  if (!reduceMotion && finePointer) {
    let cx=50, cy=50, tx=50, ty=50, raf=0;
    const follow = () => {
      cx += (tx-cx)*.075; cy += (ty-cy)*.075;
      document.documentElement.style.setProperty('--cursor-x', `${cx}%`);
      document.documentElement.style.setProperty('--cursor-y', `${cy}%`);
      if (Math.abs(tx-cx)>.02 || Math.abs(ty-cy)>.02) raf=requestAnimationFrame(follow); else raf=0;
    };
    window.addEventListener('pointermove', e => { tx=e.clientX/Math.max(1,innerWidth)*100; ty=e.clientY/Math.max(1,innerHeight)*100; if(!raf) raf=requestAnimationFrame(follow); }, {passive:true});
  }

  const revealEls = $$('.reveal');
  if (reduceMotion) {
    revealEls.forEach(el => el.classList.add('motion-visible'));
  } else if ('IntersectionObserver' in window) {
    // Reveal is intentionally short and overlap-friendly: no artificial pause between sections/cards.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('motion-ready');
        el.style.setProperty('--reveal-delay', `${Math.min(Number(el.dataset.revealIndex || 0) % 4, 3) * 22}ms`);
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('motion-visible')));
        if (el.classList.contains('program-card')) {
          const bar = el.querySelector('.mini-progress span');
          if (bar) bar.style.width = `${el.dataset.progress || 0}%`;
        }
        observer.unobserve(el);
      });
    }, {threshold:.02, rootMargin:'0px 0px -2% 0px'});
    revealEls.forEach((el,i) => { el.dataset.revealIndex = i; observer.observe(el); });
  } else {
    revealEls.forEach(el => el.classList.add('motion-visible'));
  }

  // Animate program bars even if their reveal observer has already fired.
  const progressObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const bar = entry.target.querySelector('.mini-progress span');
      if (bar) bar.style.width = `${entry.target.dataset.progress || 0}%`;
      progressObserver.unobserve(entry.target);
    });
  }, {threshold:.3}) : null;
  $$('.program-card').forEach(card => progressObserver?.observe(card));

  // Active section indicator.
  const navLinks = $$('#navMenu a');
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const updateChrome = () => {
    const scrollY = window.scrollY || 0;
    navbar?.classList.toggle('scrolled', scrollY > 24);
    $('#backTop')?.classList.toggle('show', scrollY > 500);
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - innerHeight);
    progressBar.style.transform = `scaleX(${Math.min(1, scrollY / max)})`;
    let active = sections[0];
    sections.forEach(section => { if (section.getBoundingClientRect().top <= 130) active = section; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${active?.id}`));
  };
  window.addEventListener('scroll', updateChrome, {passive:true});
  window.addEventListener('resize', updateChrome, {passive:true});
  updateChrome();
  $('#backTop')?.addEventListener('click', () => window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}));

  // Pointer cards are bound after dynamic member cards exist.
  bindCardMotion(document);

  // Loader can never block the page indefinitely.
  const hideLoader = () => {
    const loader = $('#loader');
    if (!loader) return;
    loader.classList.add('hidden');
    loader.setAttribute('aria-hidden','true');
  };
  requestAnimationFrame(() => setTimeout(hideLoader, 260));
  window.addEventListener('load', () => setTimeout(hideLoader, 100));
  window.addEventListener('pageshow', hideLoader);

  applyPortraitCutout(document);

})();

