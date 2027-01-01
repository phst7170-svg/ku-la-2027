// =========================================================================
// KU LA 2027 — Mobile-First Offline Travel App Logic
// =========================================================================
(function () {
  'use strict';

  const {
    CAT_STYLES,
    SCHEDULE,
    WEEKENDS,
    IMMIGRATION_QA,
    DEFAULT_TODOS,
    PACK_CATS,
    DEFAULT_PACK,
    DEFAULT_EMERGENCY,
    WISHLIST_AREAS,
    DEFAULT_WISHLIST,
    BUDGET_CATS
  } = window.KU_DATA;

  const SCHEDULE_MAP = {};
  SCHEDULE.forEach((item, idx) => {
    SCHEDULE_MAP[item.date] = { ...item, idx };
  });

  // =======================================================================
  // STORAGE, ESCAPING & TOAST (WITH UNDO)
  // =======================================================================
  const KEYS = {
    todos: 'ku2027_todos',
    todosVer: 'ku2027_todos_ver',
    pack: 'ku2027_pack',
    packVer: 'ku2027_pack_ver',
    budget: 'ku2027_total_budget',
    rate: 'ku2027_exchange_rate',
    expenses: 'ku2027_expenses',
    emergency: 'ku2027_emergency',
    wishlist: 'ku2027_wishlist',
    wishlistDeleted: 'ku2027_wishlist_deleted',
    remitHidden: 'ku2027_remit_hidden',
    previewDate: 'ku2027_preview_date',
    memoPrefix: 'ku2027_memo_'
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore quota / private browsing errors gracefully
    }
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  let undoHandler = null;

  function showToast(msg, onUndo = null) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toastMsg');
    const undoBtn = document.getElementById('toastUndoBtn');

    msgEl.textContent = msg;
    undoHandler = onUndo;
    if (typeof onUndo === 'function') {
      undoBtn.classList.remove('hidden');
    } else {
      undoBtn.classList.add('hidden');
    }

    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-show');
      undoHandler = null;
    }, onUndo ? 4200 : 2100);
  }

  document.getElementById('toastUndoBtn').addEventListener('click', () => {
    if (typeof undoHandler === 'function') {
      const fn = undoHandler;
      undoHandler = null;
      document.getElementById('toast').classList.remove('is-show');
      fn();
    }
  });

  // =======================================================================
  // BODY SCROLL LOCK (iOS Safari Safe)
  // =======================================================================
  let lockedScrollY = 0;
  let openModalsCount = 0;

  function lockBodyScroll() {
    if (openModalsCount === 0) {
      lockedScrollY = window.scrollY || window.pageYOffset || 0;
      document.body.style.top = `-${lockedScrollY}px`;
      document.body.classList.add('modal-open');
    }
    openModalsCount++;
  }

  function unlockBodyScroll() {
    openModalsCount = Math.max(0, openModalsCount - 1);
    if (openModalsCount === 0) {
      document.body.classList.remove('modal-open');
      document.body.style.top = '';
      window.scrollTo(0, lockedScrollY);
    }
  }

  // =======================================================================
  // TIMEZONE-SAFE DATE & DUAL CLOCK (Fixes PST D-Day Bug!)
  // =======================================================================
  function getDateStrInTZ(tz) {
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date());
      const y = parts.find((p) => p.type === 'year').value;
      const m = parts.find((p) => p.type === 'month').value;
      const d = parts.find((p) => p.type === 'day').value;
      return `${y}-${m}-${d}`;
    } catch {
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    }
  }

  function daysBetweenISO(isoA, isoB) {
    const [ya, ma, da] = isoA.split('-').map(Number);
    const [yb, mb, db] = isoB.split('-').map(Number);
    const utcA = Date.UTC(ya, ma - 1, da);
    const utcB = Date.UTC(yb, mb - 1, db);
    return Math.round((utcB - utcA) / 86400000);
  }

  function getActiveDateStr() {
    const preview = loadJSON(KEYS.previewDate, '');
    if (preview && SCHEDULE_MAP[preview]) return preview;
    const laToday = getDateStrInTZ('America/Los_Angeles');
    if (SCHEDULE_MAP[laToday]) return laToday;
    return getDateStrInTZ('Asia/Seoul');
  }

  function updateClocks() {
    const now = new Date();
    const fmtTime = (tz) =>
      new Intl.DateTimeFormat('ko-KR', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
    const fmtDate = (tz) =>
      new Intl.DateTimeFormat('ko-KR', {
        timeZone: tz,
        month: 'numeric',
        day: 'numeric',
        weekday: 'short'
      }).format(now);

    try {
      document.getElementById('clockKstTime').textContent = fmtTime('Asia/Seoul');
      document.getElementById('clockKstDate').textContent = fmtDate('Asia/Seoul');
      document.getElementById('clockLaTime').textContent = fmtTime('America/Los_Angeles');
      document.getElementById('clockLaDate').textContent = fmtDate('America/Los_Angeles');
    } catch {
      // Fallback if Intl timeZone unavailable
    }
  }

  // =======================================================================
  // STATE
  // =======================================================================
  let activeTab = 'home';

  // 저장된 예전 할 일 목록에는 새로 생긴 항목(id 11~)만 한 번 추가
  const TODOS_VER = 2;
  const upgradeTodos = (saved, ver) =>
    ver === TODOS_VER ? saved : [...saved, ...DEFAULT_TODOS.filter((d) => d.id > 10)];

  function loadTodos() {
    const saved = loadJSON(KEYS.todos, null);
    const items = saved ? upgradeTodos(saved, loadJSON(KEYS.todosVer, 1)) : DEFAULT_TODOS;
    saveJSON(KEYS.todos, items);
    saveJSON(KEYS.todosVer, TODOS_VER);
    return items;
  }

  let todos = loadTodos();

  // 짐 목록이 바뀌면 저장된 예전 목록을 새 목록으로 옮김 (체크·삭제·직접 추가한 항목은 유지)
  const PACK_VER = 5;
  const OLD_PACK_MAX_ID = 19;

  function migratePack(saved) {
    const savedById = new Map(saved.map((i) => [i.id, i]));
    const newIds = new Set(DEFAULT_PACK.map((d) => d.id));
    const fresh = DEFAULT_PACK
      .map((d) => ({ d, oldId: d.from || d.id }))
      .filter(({ oldId }) => oldId > OLD_PACK_MAX_ID || savedById.has(oldId))
      .map(({ d, oldId }) => ({ ...d, done: !!savedById.get(oldId)?.done }));
    const kept = saved.filter((i) => !newIds.has(i.id) && (i.id > OLD_PACK_MAX_ID || i.done));
    return [...fresh, ...kept];
  }

  // 버전 2 이후 목록에는 그 뒤에 생긴 항목만 추가 (지운 항목이 되살아나지 않도록)
  const PACK_ADDED = { 3: [155, 156], 4: [157, 168, 169, 170], 5: [171, 172, 173, 174, 175, 176, 177, 178, 179, 180] };

  function upgradePack(saved, ver) {
    if (ver === PACK_VER) return saved;
    if (!(ver >= 2)) return migratePack(saved);
    const added = Object.keys(PACK_ADDED).filter((v) => v > ver).flatMap((v) => PACK_ADDED[v]);
    return [...saved, ...DEFAULT_PACK.filter((d) => added.includes(d.id))];
  }

  function loadPack() {
    const saved = loadJSON(KEYS.pack, null);
    const ver = loadJSON(KEYS.packVer, 1);
    if (ver === PACK_VER) return saved || DEFAULT_PACK;
    const items = saved ? upgradePack(saved, ver) : DEFAULT_PACK;
    saveJSON(KEYS.pack, items);
    saveJSON(KEYS.packVer, PACK_VER);
    return items;
  }

  // 기본 목록에서 뺀 항목 (162: 2박 3일용 보조가방, 166: TSA 자물쇠)은 저장된 목록에서도 제거
  const dropRemovedPack = (items) => items.filter((i) => i.id !== 162 && i.id !== 166);

  let packItems = dropRemovedPack(loadPack());
  let totalBudgetUsd = loadJSON(KEYS.budget, 1250);
  let exchangeRate = loadJSON(KEYS.rate, 1330);
  let expenses = loadJSON(KEYS.expenses, []);
  let emergency = { ...DEFAULT_EMERGENCY, ...loadJSON(KEYS.emergency, {}) };

  function loadMergedWishlist() {
    const saved = loadJSON(KEYS.wishlist, null);
    const deletedIds = new Set(loadJSON(KEYS.wishlistDeleted, []));
    if (!Array.isArray(saved)) {
      return DEFAULT_WISHLIST.map((item) => ({ ...item }));
    }
    const existingIds = new Set(saved.map((item) => item.id));
    const merged = [...saved];
    DEFAULT_WISHLIST.forEach((def) => {
      if (!existingIds.has(def.id) && !deletedIds.has(def.id)) {
        merged.unshift({ ...def });
      }
    });
    return merged;
  }

  let wishlist = loadMergedWishlist();
  let wlAreaFilter = '전체';
  let wlStatusFilter = 'all';

  let scheduleView = window.innerWidth >= 768 ? 'calendar' : 'timeline';
  let monthFilter = 'all';
  let catFilter = 'all';
  let selectedCalDate = '2027-01-07';

  let selectedCurrency = 'USD';
  let expFilter = 'ALL';
  let currentTipRate = 18;
  let splitCount = 1;

  // =======================================================================
  // TAB NAVIGATION (5-Tab SPA)
  // =======================================================================
  function switchTab(tabName, scrollTargetId = null) {
    activeTab = tabName;
    document.querySelectorAll('.tab-view').forEach((v) => {
      v.classList.toggle('is-active', v.id === `view-${tabName}`);
    });
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === tabName);
    });

    if (scrollTargetId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll('[data-tab-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tabJump));
  });

  // Home Quick Actions
  document.getElementById('quickImmBtn').addEventListener('click', openImmModal);
  document.getElementById('quickTipBtn').addEventListener('click', () => {
    switchTab('guide', 'tipCalcCard');
    setTimeout(() => document.getElementById('calcSubtotal').focus(), 260);
  });
  document.getElementById('quickExpBtn').addEventListener('click', () => {
    switchTab('budget', 'expenseForm');
    setTimeout(() => document.getElementById('expItem').focus(), 260);
  });
  document.getElementById('quickEmergBtn').addEventListener('click', () => {
    switchTab('guide', 'emergencyCard');
  });

  // =======================================================================
  // HOME DASHBOARD (Pre-Departure vs LA Local Context Mode)
  // =======================================================================
  function renderHome() {
    const previewDate = loadJSON(KEYS.previewDate, '');
    const activeDate = getActiveDateStr();
    const todayItem = SCHEDULE_MAP[activeDate] || null;
    const isLaMode = Boolean(todayItem);

    // Preview Notice
    const previewNotice = document.getElementById('previewModeNotice');
    if (previewDate && SCHEDULE_MAP[previewDate]) {
      previewNotice.classList.remove('hidden');
      document.getElementById('previewDayLabel').textContent =
        `Day ${SCHEDULE_MAP[previewDate].idx + 1} · ${previewDate.slice(5).replace('-', '.')}`;
    } else {
      previewNotice.classList.add('hidden');
    }

    // Remit Banner
    const remitHidden = loadJSON(KEYS.remitHidden, false);
    const remitBanner = document.getElementById('remitBanner');
    remitBanner.classList.toggle('hidden', remitHidden || isLaMode);

    // Hero D-Day / Trip Day
    const ddayLabel = document.getElementById('ddayLabel');
    const ddayVal = document.getElementById('ddayDisplay');
    const modeBadge = document.getElementById('heroModeBadge');

    if (isLaMode) {
      const dayNum = todayItem.idx + 1;
      modeBadge.textContent = '🌴 LA 현지 모드';
      ddayLabel.textContent = '28일 연수 진행 중';
      ddayVal.textContent = `DAY ${dayNum}`;
    } else {
      const diff = daysBetweenISO(activeDate, '2027-01-07');
      if (diff > 0) {
        modeBadge.textContent = '✈️ 출국 준비 모드';
        ddayLabel.textContent = '인천 출발까지';
        ddayVal.textContent = `D-${diff}`;
      } else if (diff === 0) {
        modeBadge.textContent = '🛫 오늘 출국!';
        ddayLabel.textContent = '2027.01.07 (목)';
        ddayVal.textContent = 'D-DAY';
      } else {
        modeBadge.textContent = '✨ 연수 완료';
        ddayLabel.textContent = '2027 LA 추억';
        ddayVal.textContent = 'DONE';
      }
    }

    // Context Card
    const ctxCard = document.getElementById('homeContextCard');
    if (isLaMode) {
      const st = CAT_STYLES[todayItem.cat];
      const tomorrow = SCHEDULE[todayItem.idx + 1] || null;
      const mapsHtml = (todayItem.maps || [])
        .map(
          (m) =>
            `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.q)}" target="_blank" rel="noopener noreferrer" class="map-chip" style="padding:7px 11px;font-size:12px;">📍 ${esc(m.label)}</a>`
        )
        .join('');

      ctxCard.className = 'context-card la-mode';
      ctxCard.innerHTML = `
        <div class="context-head">
          <span class="status-chip ${st.tone}">오늘 · Day ${todayItem.idx + 1} (${todayItem.date.slice(5).replace('-', '.')} ${todayItem.dow})</span>
          <span style="font-size:12px;font-weight:700;color:var(--text-muted);">${esc(todayItem.time || '')}</span>
        </div>
        <h3 style="margin:10px 0 6px;font-size:19px;font-weight:800;color:var(--navy);line-height:1.3;">${esc(todayItem.title)}</h3>
        <p style="margin:0;font-size:13.5px;color:var(--text-sub);line-height:1.55;">${esc(todayItem.details)}</p>
        <div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--sun-soft);color:#78350F;font-size:12.5px;font-weight:600;">
          💡 ${esc(todayItem.tips)}
        </div>
        ${mapsHtml ? `<div class="map-chip-row" style="margin-top:12px;">${mapsHtml}</div>` : ''}
        <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--border);">
          <span style="font-size:12px;color:var(--text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            ${tomorrow ? `내일: <strong>${esc(tomorrow.short)}</strong>` : '🎉 마지막 날! 안전한 귀국 되세요'}
          </span>
          <button type="button" id="homeOpenTodayBtn" class="btn btn-primary btn-sm" style="flex-shrink:0;">상세 · 메모 →</button>
        </div>
      `;
      document.getElementById('homeOpenTodayBtn').addEventListener('click', () => openModal(todayItem.idx));
    } else {
      const pendingTodos = todos.filter((t) => !t.done);
      const top3 = pendingTodos.slice(0, 3);
      ctxCard.className = 'context-card';
      ctxCard.innerHTML = `
        <div class="context-head">
          <span class="status-chip coral">📌 지금 챙겨야 할 출국 준비</span>
          <span style="font-size:12px;font-weight:700;color:var(--text-muted);">남은 ${pendingTodos.length}개</span>
        </div>
        ${
          top3.length
            ? `<ul class="check-list" style="margin-top:8px;">
                ${top3
                  .map(
                    (t) => `
                  <li class="check-row" style="min-height:42px;padding:6px 0;">
                    <label class="check-label">
                      <input type="checkbox" class="check-box home-todo-cb" data-id="${t.id}" />
                      <span class="check-text" style="font-size:13.5px;">${esc(t.text)}</span>
                    </label>
                  </li>`
                  )
                  .join('')}
              </ul>`
            : `<p style="margin:12px 0 4px;font-size:14px;font-weight:700;color:var(--emerald);">🎉 출국 전 할 일을 모두 완료했어요!</p>`
        }
        <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;">
          <button type="button" id="homePreviewLaBtn" style="font-size:12px;font-weight:700;color:var(--teal);">🧪 LA 현지 모드 미리보기</button>
          <button type="button" id="homeGoCheckBtn" class="btn btn-soft btn-sm">전체 체크리스트 →</button>
        </div>
      `;
      ctxCard.querySelectorAll('.home-todo-cb').forEach((cb) => {
        cb.addEventListener('change', () => {
          const id = Number(cb.dataset.id);
          const item = todos.find((t) => t.id === id);
          if (item) {
            item.done = cb.checked;
            saveJSON(KEYS.todos, todos);
            renderTodos();
            renderHome();
            showToast('완료 처리되었습니다');
          }
        });
      });
      document.getElementById('homeGoCheckBtn').addEventListener('click', () => switchTab('check'));
      document.getElementById('homePreviewLaBtn').addEventListener('click', () => {
        saveJSON(KEYS.previewDate, '2027-01-07');
        document.getElementById('previewDaySelect').value = '2027-01-07';
        renderHome();
        renderSchedule();
        showToast('LA Day 1 미리보기 모드로 전환했어요');
      });
    }

    // Mini Summary Cards on Home
    const todoDone = todos.filter((t) => t.done).length;
    const packDone = packItems.filter((p) => p.done).length;
    const totalCheck = todos.length + packItems.length;
    const doneCheck = todoDone + packDone;
    const pctCheck = totalCheck ? Math.round((doneCheck / totalCheck) * 100) : 0;

    document.getElementById('homeCheckBadge').textContent = `${pctCheck}%`;
    document.getElementById('homeCheckSummary').textContent =
      `할 일 ${todoDone}/${todos.length} · 짐 ${packDone}/${packItems.length}`;
    document.getElementById('homeCheckBar').style.width = `${pctCheck}%`;

    const spentUsd = expenses.filter((e) => e.currency === 'USD').reduce((s, e) => s + e.amount, 0);
    const spentKrw = expenses.filter((e) => e.currency === 'KRW').reduce((s, e) => s + e.amount, 0);
    const remainUsd = totalBudgetUsd - spentUsd;
    document.getElementById('homeBudgetRemain').textContent =
      `${remainUsd < 0 ? '-' : ''}$${Math.abs(remainUsd).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
    document.getElementById('homeBudgetSub').textContent =
      `지출 $${spentUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
    document.getElementById('homeBudgetKrw').textContent = `국내 준비 ₩${spentKrw.toLocaleString()}`;

    // Wishlist Quick Strip on Home
    const activeWl = wishlist.filter((w) => w.status !== 'visited');
    document.getElementById('homeWishlistCount').textContent = `${wishlist.length}곳`;
    document.getElementById('homeWishlistPreview').textContent = activeWl.length
      ? activeWl.map((w) => w.name).join(' · ')
      : wishlist.length
      ? '모든 후보지 방문 완료! 🎉'
      : '아직 후보지가 없어요. 추가해 보세요!';
  }

  document.getElementById('homeWishlistJump').addEventListener('click', () => {
    scheduleView = 'wishlist';
    renderSchedule();
    switchTab('schedule');
  });

  document.getElementById('dismissRemitBtn').addEventListener('click', () => {
    saveJSON(KEYS.remitHidden, true);
    renderHome();
    showToast('알림을 숨겼습니다', () => {
      saveJSON(KEYS.remitHidden, false);
      renderHome();
    });
  });

  document.getElementById('exitPreviewBtn').addEventListener('click', () => {
    saveJSON(KEYS.previewDate, '');
    document.getElementById('previewDaySelect').value = '';
    renderHome();
    renderSchedule();
    showToast('실제 오늘 날짜 기준으로 돌아왔습니다');
  });

  // =======================================================================
  // SCHEDULE: TIMELINE & APPLE-STYLE COMPACT DOT CALENDAR
  // =======================================================================
  function getDayMemo(dateStr) {
    try {
      return localStorage.getItem(KEYS.memoPrefix + dateStr) || '';
    } catch {
      return '';
    }
  }

  function setDayMemo(dateStr, txt) {
    try {
      const v = txt.trim();
      if (v) localStorage.setItem(KEYS.memoPrefix + dateStr, v);
      else localStorage.removeItem(KEYS.memoPrefix + dateStr);
    } catch {
      // ignore
    }
  }

  function syncScheduleViewButtons() {
    document.getElementById('viewTimelineBtn').classList.toggle('is-active', scheduleView === 'timeline');
    document.getElementById('viewCalBtn').classList.toggle('is-active', scheduleView === 'calendar');
    document.getElementById('viewWishlistBtn').classList.toggle('is-active', scheduleView === 'wishlist');

    const isWl = scheduleView === 'wishlist';
    document.getElementById('scheduleFilterWrap').classList.toggle('hidden', isWl);
    document.getElementById('scheduleContainer').classList.toggle('hidden', isWl);
    document.getElementById('wishlistPane').classList.toggle('hidden', !isWl);
    document.getElementById('monthTabGroup').classList.toggle('hidden', scheduleView !== 'calendar');
  }

  function renderSchedule() {
    syncScheduleViewButtons();
    if (scheduleView === 'wishlist') {
      renderWishlist();
      return;
    }

    const container = document.getElementById('scheduleContainer');
    container.innerHTML = '';

    if (scheduleView === 'timeline') {
      container.appendChild(buildTimeline());
    } else {
      if (monthFilter === 'all' || monthFilter === '1') {
        container.appendChild(buildMonthCalendar(2027, 0, '2027년 1월 (January)'));
      }
      if (monthFilter === 'all' || monthFilter === '2') {
        container.appendChild(buildMonthCalendar(2027, 1, '2027년 2월 (February)'));
      }
      const preview = buildCalPreviewCard();
      if (preview) container.appendChild(preview);
    }
  }

  function buildTimeline() {
    const activeDate = getActiveDateStr();
    const list = document.createElement('div');
    list.className = 'timeline-list';

    const filtered = SCHEDULE.filter((item) => catFilter === 'all' || item.cat === catFilter);
    filtered.forEach((item) => {
      const st = CAT_STYLES[item.cat];
      const hasMemo = Boolean(getDayMemo(item.date));
      const isToday = item.date === activeDate;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tl-item${isToday ? ' is-today' : ''}`;
      btn.innerHTML = `
        <span class="tl-dot dot-${st.tone}"></span>
        <div class="tl-meta">
          <div class="tl-meta-left">
            <span class="tl-date">${item.date.slice(5).replace('-', '.')} (${item.dow})</span>
            <span class="status-chip ${st.tone}" style="padding:2px 8px;font-size:11px;">${item.cat} · ${st.short}</span>
            ${isToday ? '<span class="status-chip coral" style="padding:2px 8px;font-size:11px;">TODAY</span>' : ''}
            ${hasMemo ? '<span title="메모 있음" style="font-size:12px;">📝</span>' : ''}
          </div>
          <span style="font-size:11px;font-weight:600;color:var(--text-muted);">Day ${SCHEDULE_MAP[item.date].idx + 1}</span>
        </div>
        <div class="tl-title">${esc(item.title)}</div>
        <div class="tl-detail">${esc(item.details)}</div>
        <div class="tl-foot">
          <span>${item.maps && item.maps.length ? `📍 지도 ${item.maps.length}곳` : '📋 일정 안내'}</span>
          <span>상세 · 메모 →</span>
        </div>
      `;
      btn.addEventListener('click', () => openModal(SCHEDULE_MAP[item.date].idx));
      list.appendChild(btn);
    });
    return list;
  }

  function buildMonthCalendar(year, mIdx, title) {
    const firstDay = new Date(year, mIdx, 1).getDay();
    const daysInMonth = new Date(year, mIdx + 1, 0).getDate();
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

    const card = document.createElement('div');
    card.className = 'cal-card';
    card.innerHTML = `
      <div class="cal-month-head">
        <h3 class="cal-month-title">${title}</h3>
        <span style="font-size:11px;color:var(--text-muted);font-weight:600;">날짜 탭 → 미리보기</span>
      </div>
      <div class="cal-weekdays">
        ${weekdays.map((w, i) => `<div class="${i === 0 ? 'sun' : i === 6 ? 'sat' : ''}">${w}</div>`).join('')}
      </div>
      <div class="cal-grid" data-grid></div>
    `;

    const grid = card.querySelector('[data-grid]');
    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement('div');
      empty.className = 'cal-cell is-empty';
      grid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(mIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const item = SCHEDULE_MAP[dateStr];
      const dowIdx = (firstDay + d - 1) % 7;

      if (!item) {
        const cell = document.createElement('div');
        cell.className = 'cal-cell is-outside';
        cell.textContent = d;
        grid.appendChild(cell);
        continue;
      }

      const st = CAT_STYLES[item.cat];
      const dimmed = catFilter !== 'all' && item.cat !== catFilter;
      const isSelected = selectedCalDate === dateStr;
      const hasMemo = Boolean(getDayMemo(dateStr));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cal-cell is-trip${dimmed ? ' is-dimmed' : ''}${isSelected ? ' is-selected' : ''}`;
      btn.innerHTML = `
        <span class="cal-day-num ${dowIdx === 0 ? 'sun' : dowIdx === 6 ? 'sat' : ''}">${d}</span>
        <span class="cal-desktop-short">${esc(item.short)}</span>
        <span class="cal-dots">
          <span class="cal-dot dot-${st.tone}"></span>
          ${hasMemo ? '<span class="cal-memo-dot" title="메모"></span>' : ''}
        </span>
      `;
      btn.addEventListener('click', () => {
        if (selectedCalDate === dateStr) {
          openModal(item.idx);
        } else {
          selectedCalDate = dateStr;
          renderSchedule();
        }
      });
      grid.appendChild(btn);
    }
    return card;
  }

  function buildCalPreviewCard() {
    const item = SCHEDULE_MAP[selectedCalDate];
    if (!item) return null;
    const st = CAT_STYLES[item.cat];
    const hasMemo = Boolean(getDayMemo(item.date));
    const card = document.createElement('div');
    card.className = 'cal-preview';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="font-display" style="font-size:13.5px;font-weight:800;color:var(--navy);">2027.${item.date.slice(5).replace('-', '.')} (${item.dow})</span>
          <span class="status-chip ${st.tone}" style="padding:2px 9px;font-size:11px;">${item.cat} · ${st.name}</span>
          ${hasMemo ? '<span style="font-size:12px;">📝 메모</span>' : ''}
        </div>
        <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Day ${item.idx + 1}/28</span>
      </div>
      <div style="margin-top:8px;font-size:16.5px;font-weight:800;color:var(--navy);">${esc(item.title)}</div>
      <p style="margin:5px 0 12px;font-size:13px;color:var(--text-sub);line-height:1.5;">${esc(item.details)}</p>
      <button type="button" class="btn btn-primary btn-sm btn-full">상세 정보 · 구글맵 · 메모 열기 →</button>
    `;
    card.querySelector('button').addEventListener('click', () => openModal(item.idx));
    return card;
  }

  document.getElementById('viewTimelineBtn').addEventListener('click', () => {
    scheduleView = 'timeline';
    renderSchedule();
  });
  document.getElementById('viewCalBtn').addEventListener('click', () => {
    scheduleView = 'calendar';
    renderSchedule();
  });
  document.getElementById('viewWishlistBtn').addEventListener('click', () => {
    scheduleView = 'wishlist';
    renderSchedule();
  });

  // =======================================================================
  // WISHLIST / CANDIDATE PLACES
  // =======================================================================
  const WL_STATUS_META = {
    candidate: { label: '⭐ 후보', next: 'confirmed', nextMsg: '확정 상태로 바꿨어요' },
    confirmed: { label: '✅ 확정', next: 'visited', nextMsg: '방문 완료로 표시했어요' },
    visited: { label: '🏁 방문완료', next: 'candidate', nextMsg: '다시 후보로 돌렸어요' }
  };

  function renderWishlistAreaPills() {
    const wrap = document.getElementById('wlAreaPills');
    wrap.innerHTML = '';
    WISHLIST_AREAS.forEach((area) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill${wlAreaFilter === area ? ' is-active' : ''}`;
      btn.textContent = area;
      btn.addEventListener('click', () => {
        wlAreaFilter = area;
        renderWishlist();
      });
      wrap.appendChild(btn);
    });
  }

  function renderWishlist() {
    document.getElementById('wishlistCountBadge').textContent = String(wishlist.length);
    renderWishlistAreaPills();

    const listEl = document.getElementById('wishlistList');
    listEl.innerHTML = '';

    const filtered = wishlist.filter((item) => {
      const areaOk = wlAreaFilter === '전체' || item.area === wlAreaFilter;
      const statusOk = wlStatusFilter === 'all' || item.status === wlStatusFilter;
      return areaOk && statusOk;
    });

    if (!filtered.length) {
      listEl.innerHTML =
        '<div class="card" style="text-align:center;color:var(--text-muted);font-size:13.5px;padding:28px 16px;">해당 조건의 후보지가 없어요. 우측 상단 <strong>+ 후보 추가</strong>로 새 장소를 담아보세요!</div>';
      return;
    }

    filtered.forEach((item) => {
      const stMeta = WL_STATUS_META[item.status] || WL_STATUS_META.candidate;
      const schedEntry = item.suggestedDate ? SCHEDULE_MAP[item.suggestedDate] : null;
      const dateLabel = schedEntry
        ? `${item.suggestedDate.slice(5).replace('-', '.')} (${schedEntry.dow})`
        : '';

      const card = document.createElement('div');
      card.className = `wl-card${item.status === 'confirmed' ? ' is-confirmed' : ''}${item.status === 'visited' ? ' is-visited' : ''}`;
      card.innerHTML = `
        <div class="wl-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
              <button type="button" class="wl-status-btn ${esc(item.status)}" title="탭해서 상태 변경">${stMeta.label}</button>
              <span class="wl-meta-pill">${esc(item.area)}</span>
              <span class="wl-meta-pill">${esc(item.cat)}</span>
              ${item.estCost ? `<span class="wl-meta-pill">💵 ${esc(item.estCost)}</span>` : ''}
            </div>
            <h3 style="margin:0;font-size:16.5px;font-weight:800;color:var(--navy);line-height:1.3;">${esc(item.name)}</h3>
          </div>
          <button type="button" class="del-icon-btn wl-del-btn" aria-label="후보지 삭제">✕</button>
        </div>

        ${item.hours ? `<div class="wl-hours">🕒 ${esc(item.hours)}</div>` : ''}
        ${item.note ? `<p class="wl-note">${esc(item.note)}</p>` : ''}

        <div class="wl-actions">
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery || item.name)}" target="_blank" rel="noopener noreferrer" class="map-chip" style="padding:7px 11px;font-size:12px;">📍 구글맵 ↗</a>
          ${item.url ? `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="min-height:34px;">🔗 공식·예매 ↗</a>` : ''}
          ${schedEntry ? `<button type="button" class="btn btn-soft btn-sm wl-jump-day" style="min-height:34px;">📅 ${dateLabel} 일정</button>` : ''}
          ${schedEntry ? `<button type="button" class="btn btn-primary btn-sm wl-push-memo" style="min-height:34px;">📝 ${dateLabel} 메모에 담기</button>` : ''}
        </div>
      `;

      // Cycle status on tap
      card.querySelector('.wl-status-btn').addEventListener('click', () => {
        item.status = stMeta.next;
        saveJSON(KEYS.wishlist, wishlist);
        renderWishlist();
        renderHome();
        showToast(stMeta.nextMsg);
      });

      // Jump to suggested day modal
      const jumpBtn = card.querySelector('.wl-jump-day');
      if (jumpBtn && schedEntry) {
        jumpBtn.addEventListener('click', () => openModal(schedEntry.idx));
      }

      // Append place into suggested day's personal memo
      const pushMemoBtn = card.querySelector('.wl-push-memo');
      if (pushMemoBtn && schedEntry) {
        pushMemoBtn.addEventListener('click', () => {
          const prev = getDayMemo(item.suggestedDate);
          const snippet = `⭐ ${item.name}${item.estCost ? ` (${item.estCost})` : ''}`;
          if (prev.includes(item.name)) {
            showToast(`${dateLabel} 메모에 이미 들어있어요`);
            return;
          }
          const nextMemo = prev ? `${prev}\n${snippet}` : snippet;
          setDayMemo(item.suggestedDate, nextMemo);
          showToast(`${dateLabel} 일정 메모에 담았어요!`, () => {
            setDayMemo(item.suggestedDate, prev);
          });
        });
      }

      // Delete with Undo
      card.querySelector('.wl-del-btn').addEventListener('click', () => {
        const origIdx = wishlist.findIndex((w) => w.id === item.id);
        const snapshot = { ...item };
        wishlist = wishlist.filter((w) => w.id !== item.id);
        saveJSON(KEYS.wishlist, wishlist);

        const deletedIds = new Set(loadJSON(KEYS.wishlistDeleted, []));
        deletedIds.add(item.id);
        saveJSON(KEYS.wishlistDeleted, [...deletedIds]);

        renderWishlist();
        renderHome();
        showToast('후보지를 삭제했습니다', () => {
          wishlist.splice(origIdx, 0, snapshot);
          saveJSON(KEYS.wishlist, wishlist);
          const delSet = new Set(loadJSON(KEYS.wishlistDeleted, []));
          delSet.delete(snapshot.id);
          saveJSON(KEYS.wishlistDeleted, [...delSet]);
          renderWishlist();
          renderHome();
        });
      });

      listEl.appendChild(card);
    });
  }

  document.querySelectorAll('.wl-status-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      wlStatusFilter = btn.dataset.wlStatus;
      document.querySelectorAll('.wl-status-filter').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderWishlist();
    });
  });

  const wlForm = document.getElementById('wishlistAddForm');
  document.getElementById('toggleAddWlBtn').addEventListener('click', () => {
    wlForm.classList.toggle('hidden');
    if (!wlForm.classList.contains('hidden')) {
      document.getElementById('wlNameIn').focus();
    }
  });
  document.getElementById('cancelAddWlBtn').addEventListener('click', () => {
    wlForm.classList.add('hidden');
  });

  wlForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('wlNameIn').value.trim();
    if (!name) return;
    const rawUrl = document.getElementById('wlUrlIn').value.trim();
    const safeUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : '';

    const entry = {
      id: 'wl-user-' + Date.now(),
      name,
      area: document.getElementById('wlAreaIn').value,
      cat: document.getElementById('wlCatIn').value,
      status: 'candidate',
      suggestedDate: document.getElementById('wlDateIn').value,
      estCost: document.getElementById('wlCostIn').value.trim(),
      hours: document.getElementById('wlHoursIn').value.trim(),
      mapQuery: document.getElementById('wlMapIn').value.trim() || name,
      url: safeUrl,
      note: document.getElementById('wlNoteIn').value.trim()
    };

    wishlist.unshift(entry);
    saveJSON(KEYS.wishlist, wishlist);
    wlForm.reset();
    wlForm.classList.add('hidden');
    wlAreaFilter = '전체';
    wlStatusFilter = 'all';
    document.querySelectorAll('.wl-status-filter').forEach((b) =>
      b.classList.toggle('is-active', b.dataset.wlStatus === 'all')
    );
    renderWishlist();
    renderHome();
    showToast('후보 리스트에 추가했어요!');
  });
  document.querySelectorAll('.month-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      monthFilter = btn.dataset.month;
      document.querySelectorAll('.month-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderSchedule();
    });
  });
  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      catFilter = btn.dataset.cat;
      document.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderSchedule();
    });
  });

  // =======================================================================
  // SWIPEABLE DETAIL BOTTOM SHEET (Guaranteed Memo Auto-Save!)
  // =======================================================================
  const detailModal = document.getElementById('detailModal');
  const detailPanel = document.getElementById('detailSheetPanel');
  const modalImg = document.getElementById('modalImage');
  const modalFallback = document.getElementById('modalImageFallback');
  const memoInput = document.getElementById('memoInput');
  const memoStatus = document.getElementById('memoStatus');

  let activeModalIdx = null;
  let memoSaveTimer = null;

  function flushModalMemo(showIndicator = false) {
    if (activeModalIdx === null) return;
    clearTimeout(memoSaveTimer);
    const item = SCHEDULE[activeModalIdx];
    setDayMemo(item.date, memoInput.value);
    renderSchedule();
    if (showIndicator) {
      memoStatus.style.opacity = '1';
      clearTimeout(window._memoFade);
      window._memoFade = setTimeout(() => {
        memoStatus.style.opacity = '0';
      }, 1400);
    }
  }

  function openModal(idx) {
    if (idx < 0 || idx >= SCHEDULE.length) return;
    const wasClosed = activeModalIdx === null;
    if (!wasClosed) {
      flushModalMemo(false);
    }

    activeModalIdx = idx;
    const item = SCHEDULE[idx];
    const st = CAT_STYLES[item.cat];

    // Image with instant offline fallback
    modalImg.classList.remove('hidden');
    modalFallback.classList.add('hidden');
    document.getElementById('fallbackEmoji').textContent = st.emoji;
    document.getElementById('fallbackTitle').textContent = item.title;
    modalImg.onerror = () => {
      modalImg.classList.add('hidden');
      modalFallback.classList.remove('hidden');
    };
    if (!navigator.onLine) {
      modalImg.src = item.img; // still try SW cache, onerror triggers fallback if uncached
    } else {
      modalImg.src = item.img;
    }
    modalImg.alt = item.title;

    document.getElementById('modalDateBadge').textContent = `2027.${item.date.slice(5).replace('-', '.')} (${item.dow})`;
    const catBadge = document.getElementById('modalCatBadge');
    catBadge.className = `status-chip ${st.tone}`;
    catBadge.textContent = `${item.cat} · ${st.name}`;

    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalDetails').textContent = item.details;
    document.getElementById('modalTransit').textContent = item.transit;
    document.getElementById('modalTips').textContent = item.tips;

    // Google Maps deep links
    const mapsWrap = document.getElementById('modalMapsWrap');
    const mapsList = document.getElementById('modalMapsList');
    if (item.maps && item.maps.length) {
      mapsWrap.classList.remove('hidden');
      mapsList.innerHTML = item.maps
        .map(
          (m) =>
            `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.q)}" target="_blank" rel="noopener noreferrer" class="map-chip">📍 ${esc(m.label)} ↗</a>`
        )
        .join('');
    } else {
      mapsWrap.classList.add('hidden');
      mapsList.innerHTML = '';
    }

    memoInput.value = getDayMemo(item.date);
    memoStatus.style.opacity = '0';
    document.getElementById('modalDayCounter').textContent = `Day ${idx + 1} / ${SCHEDULE.length}`;
    document.getElementById('prevDayFooterBtn').disabled = idx === 0;
    document.getElementById('nextDayFooterBtn').disabled = idx === SCHEDULE.length - 1;

    if (wasClosed) {
      detailModal.classList.remove('hidden');
      lockBodyScroll();
    }
  }

  function closeModal() {
    if (activeModalIdx === null) return;
    flushModalMemo(false);
    activeModalIdx = null;
    detailModal.classList.add('hidden');
    unlockBodyScroll();
  }

  memoInput.addEventListener('input', () => {
    clearTimeout(memoSaveTimer);
    memoSaveTimer = setTimeout(() => flushModalMemo(true), 350);
  });

  document.getElementById('clearMemoBtn').addEventListener('click', () => {
    const prev = memoInput.value;
    if (!prev.trim()) return;
    memoInput.value = '';
    flushModalMemo(false);
    showToast('메모를 비웠습니다', () => {
      memoInput.value = prev;
      flushModalMemo(true);
    });
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) closeModal();
  });
  document.getElementById('prevDayFooterBtn').addEventListener('click', () => {
    if (activeModalIdx > 0) openModal(activeModalIdx - 1);
  });
  document.getElementById('nextDayFooterBtn').addEventListener('click', () => {
    if (activeModalIdx < SCHEDULE.length - 1) openModal(activeModalIdx + 1);
  });

  // Touch Swipe Left/Right on Detail Sheet
  let touchStartX = 0;
  let touchStartY = 0;
  detailPanel.addEventListener(
    'touchstart',
    (e) => {
      if (e.target === memoInput || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  detailPanel.addEventListener(
    'touchend',
    (e) => {
      if (!touchStartX || e.target === memoInput) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = 0;
      touchStartY = 0;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && activeModalIdx < SCHEDULE.length - 1) openModal(activeModalIdx + 1);
        else if (dx > 0 && activeModalIdx > 0) openModal(activeModalIdx - 1);
      }
    },
    { passive: true }
  );

  // =======================================================================
  // GUIDE: TIP + TAX + N-WAY CALCULATOR + IMMIGRATION + EMERGENCY + WEEKENDS
  // =======================================================================
  function updateTipCalc() {
    const sub = parseFloat(document.getElementById('calcSubtotal').value) || 0;
    const tax = sub * 0.095;
    const tip = sub * (currentTipRate / 100);
    const total = sub + tax + tip;
    const perPerson = total / splitCount;
    const krw = Math.round(perPerson * exchangeRate);

    document.getElementById('calcRateTag').textContent = `1$ = ₩${exchangeRate.toLocaleString()}`;
    document.getElementById('splitCountVal').textContent = `${splitCount}명`;
    document.getElementById('calcTotalLabel').textContent =
      splitCount > 1 ? `1인당 부담액 (총 $${total.toFixed(2)} ÷ ${splitCount})` : '예상 총액 (세금+팁 포함)';
    document.getElementById('calcTotal').textContent = `$${perPerson.toFixed(2)}`;
    document.getElementById('calcKrw').textContent = `약 ₩${krw.toLocaleString()}`;
    document.getElementById('calcBreakdown').textContent =
      `메뉴 $${sub.toFixed(2)} · 세금(9.5%) $${tax.toFixed(2)} · 팁(${currentTipRate}%) $${tip.toFixed(2)}`;
  }

  document.getElementById('calcSubtotal').addEventListener('input', updateTipCalc);
  document.querySelectorAll('.tip-rate-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTipRate = Number(btn.dataset.tip);
      document.querySelectorAll('.tip-rate-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      updateTipCalc();
    });
  });
  document.getElementById('splitMinus').addEventListener('click', () => {
    splitCount = Math.max(1, splitCount - 1);
    updateTipCalc();
  });
  document.getElementById('splitPlus').addEventListener('click', () => {
    splitCount = Math.min(12, splitCount + 1);
    updateTipCalc();
  });

  // One-Tap Send Calculator Amount to Budget!
  document.getElementById('sendCalcToBudgetBtn').addEventListener('click', () => {
    const sub = parseFloat(document.getElementById('calcSubtotal').value) || 0;
    if (sub <= 0) {
      showToast('먼저 메뉴 가격($)을 입력해 주세요');
      document.getElementById('calcSubtotal').focus();
      return;
    }
    const total = sub * (1 + 0.095 + currentTipRate / 100);
    const perPerson = Number((total / splitCount).toFixed(2));
    const entry = {
      id: Date.now(),
      currency: 'USD',
      date: getActiveDateStr(),
      cat: '식비·카페',
      item: splitCount > 1 ? `식사·카페 (팁 ${currentTipRate}%, ${splitCount}명 N빵)` : `식사·카페 (팁 ${currentTipRate}% 포함)`,
      amount: perPerson
    };
    expenses.push(entry);
    saveJSON(KEYS.expenses, expenses);
    renderBudget();
    renderHome();
    document.getElementById('calcSubtotal').value = '';
    updateTipCalc();
    showToast(`$${perPerson.toFixed(2)} 지출에 저장했어요!`, () => {
      expenses = expenses.filter((e) => e.id !== entry.id);
      saveJSON(KEYS.expenses, expenses);
      renderBudget();
      renderHome();
    });
  });

  // Immigration Guide & Big Screen Card (+ English TTS)
  function speakEnglish(text) {
    if (!('speechSynthesis' in window)) {
      showToast('이 기기에서 음성 읽기를 지원하지 않아요');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }

  function renderImmigration() {
    const list = document.getElementById('guideImmList');
    const bigBody = document.getElementById('immBigBody');
    list.innerHTML = '';
    bigBody.innerHTML = '';

    IMMIGRATION_QA.forEach((qa) => {
      const box = document.createElement('div');
      box.className = 'qa-box';
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div class="qa-q">Q. ${esc(qa.q)}</div>
          <button type="button" class="btn btn-soft btn-sm" style="min-height:28px;padding:3px 9px;font-size:11px;">🔊 듣기</button>
        </div>
        <div class="qa-a">"${esc(qa.a)}"</div>
        <div class="qa-ko">${esc(qa.ko)}</div>
      `;
      box.querySelector('button').addEventListener('click', () => speakEnglish(qa.a));
      list.appendChild(box);

      const bigBox = document.createElement('div');
      bigBox.className = 'qa-box';
      bigBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div class="qa-q">Q. ${esc(qa.q)}</div>
          <button type="button" class="hero-pill" style="color:#fff;font-size:11.5px;">🔊 발음</button>
        </div>
        <div class="qa-a">"${esc(qa.a)}"</div>
        <div class="qa-ko">${esc(qa.ko)}</div>
      `;
      bigBox.querySelector('button').addEventListener('click', () => speakEnglish(qa.a));
      bigBody.appendChild(bigBox);
    });
  }

  const immModal = document.getElementById('immModal');
  function openImmModal() {
    immModal.classList.remove('hidden');
    lockBodyScroll();
  }
  function closeImmModal() {
    if (immModal.classList.contains('hidden')) return;
    immModal.classList.add('hidden');
    unlockBodyScroll();
  }
  document.getElementById('openImmModalBtn').addEventListener('click', openImmModal);
  document.getElementById('closeImmModalBtn').addEventListener('click', closeImmModal);
  immModal.addEventListener('click', (e) => {
    if (e.target === immModal) closeImmModal();
  });

  // Offline Emergency Card
  function renderEmergency() {
    document.getElementById('emergAddrText').textContent = emergency.address;
    document.getElementById('emergPnrText').textContent = emergency.pnr;
    document.getElementById('emergInsText').textContent = emergency.insurance;
    document.getElementById('emergContactText').textContent = `김박사님: ${emergency.drKim} / 대표: ${emergency.rep}`;

    document.getElementById('emAddrIn').value = emergency.address;
    document.getElementById('emPnrIn').value = emergency.pnr;
    document.getElementById('emInsIn').value = emergency.insurance;
    document.getElementById('emDrKimIn').value = emergency.drKim;
    document.getElementById('emRepIn').value = emergency.rep;
  }

  const emergViewMode = document.getElementById('emergViewMode');
  const emergEditForm = document.getElementById('emergEditForm');
  const toggleEditEmergBtn = document.getElementById('toggleEditEmergBtn');

  toggleEditEmergBtn.addEventListener('click', () => {
    const editing = emergEditForm.classList.toggle('hidden');
    emergViewMode.classList.toggle('hidden', !editing);
    toggleEditEmergBtn.textContent = editing ? '편집' : '취소';
  });

  emergEditForm.addEventListener('submit', (e) => {
    e.preventDefault();
    emergency = {
      address: document.getElementById('emAddrIn').value.trim() || DEFAULT_EMERGENCY.address,
      pnr: document.getElementById('emPnrIn').value.trim() || DEFAULT_EMERGENCY.pnr,
      insurance: document.getElementById('emInsIn').value.trim() || DEFAULT_EMERGENCY.insurance,
      drKim: document.getElementById('emDrKimIn').value.trim() || DEFAULT_EMERGENCY.drKim,
      rep: document.getElementById('emRepIn').value.trim() || DEFAULT_EMERGENCY.rep
    };
    saveJSON(KEYS.emergency, emergency);
    renderEmergency();
    emergEditForm.classList.add('hidden');
    emergViewMode.classList.remove('hidden');
    toggleEditEmergBtn.textContent = '편집';
    showToast('비상 카드가 오프라인 저장되었습니다');
  });

  document.getElementById('copyAddressBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emergency.address);
      showToast('숙소 주소를 복사했습니다');
    } catch {
      showToast('복사를 지원하지 않는 환경입니다');
    }
  });

  // Weekends Grid
  function renderWeekends() {
    const grid = document.getElementById('weekendGrid');
    grid.innerHTML = '';
    WEEKENDS.forEach((w) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.justifyContent = 'space-between';
      card.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="status-chip ${w.tone}">${esc(w.badge)}</span>
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">${esc(w.est)}</span>
          </div>
          <h3 style="margin:10px 0 8px;font-size:16px;font-weight:800;color:var(--navy);">${esc(w.title)}</h3>
          <ul style="margin:0;padding-left:16px;font-size:13px;color:var(--text-sub);display:flex;flex-direction:column;gap:5px;">
            ${w.items.map(([day, desc]) => `<li><strong style="color:var(--navy);">${esc(day)}:</strong> ${esc(desc)}</li>`).join('')}
          </ul>
          <div style="margin-top:10px;font-size:12px;font-weight:700;color:var(--teal);">🚇 ${esc(w.transit)}</div>
        </div>
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;gap:6px;">
          ${w.dates
            .map(
              (d) =>
                `<button type="button" data-open-date="${d}" class="btn btn-soft btn-sm">${d.slice(5).replace('-', '/')} 상세 →</button>`
            )
            .join('')}
        </div>
      `;
      card.querySelectorAll('[data-open-date]').forEach((b) => {
        b.addEventListener('click', () => {
          const entry = SCHEDULE_MAP[b.dataset.openDate];
          if (entry) openModal(entry.idx);
        });
      });
      grid.appendChild(card);
    });
  }

  // =======================================================================
  // CHECKLIST: TODO + PACKING (Undo-Safe Delete!)
  // =======================================================================
  document.getElementById('checkTabTodo').addEventListener('click', () => {
    document.getElementById('checkTabTodo').classList.add('is-active');
    document.getElementById('checkTabPack').classList.remove('is-active');
    document.getElementById('pane-todo').classList.remove('hidden');
    document.getElementById('pane-pack').classList.add('hidden');
  });
  document.getElementById('checkTabPack').addEventListener('click', () => {
    document.getElementById('checkTabPack').classList.add('is-active');
    document.getElementById('checkTabTodo').classList.remove('is-active');
    document.getElementById('pane-pack').classList.remove('hidden');
    document.getElementById('pane-todo').classList.add('hidden');
  });

  function renderTodos() {
    const list = document.getElementById('todoList');
    list.innerHTML = '';
    const done = todos.filter((t) => t.done).length;
    const pct = todos.length ? Math.round((done / todos.length) * 100) : 0;
    document.getElementById('todoProgressText').textContent = `${done} / ${todos.length} (${pct}%)`;
    document.getElementById('todoProgressBar').style.width = `${pct}%`;

    if (!todos.length) {
      list.innerHTML = '<li style="padding:20px 0;text-align:center;font-size:13.5px;color:var(--text-muted);">등록된 할 일이 없습니다.</li>';
      return;
    }

    todos.forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = 'check-row';
      li.innerHTML = `
        <label class="check-label">
          <input type="checkbox" class="check-box" ${item.done ? 'checked' : ''} />
          <span class="check-text ${item.done ? 'is-done' : ''}">${esc(item.text)}</span>
        </label>
        <button type="button" class="del-icon-btn" aria-label="삭제">✕</button>
      `;
      li.querySelector('input').addEventListener('change', (e) => {
        item.done = e.target.checked;
        saveJSON(KEYS.todos, todos);
        renderTodos();
        renderHome();
      });
      li.querySelector('button').addEventListener('click', () => {
        const snapshot = { item: { ...item }, idx };
        todos = todos.filter((t) => t.id !== item.id);
        saveJSON(KEYS.todos, todos);
        renderTodos();
        renderHome();
        showToast('할 일을 삭제했습니다', () => {
          todos.splice(snapshot.idx, 0, snapshot.item);
          saveJSON(KEYS.todos, todos);
          renderTodos();
          renderHome();
        });
      });
      list.appendChild(li);
    });
  }

  document.getElementById('todoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    if (!text) return;
    todos.push({ id: Date.now(), text, done: false });
    saveJSON(KEYS.todos, todos);
    input.value = '';
    renderTodos();
    renderHome();
    showToast('할 일이 추가되었습니다');
  });

  function renderPacking() {
    const grid = document.getElementById('packingGrid');
    grid.innerHTML = '';
    const done = packItems.filter((i) => i.done).length;
    const pct = packItems.length ? Math.round((done / packItems.length) * 100) : 0;
    document.getElementById('packProgressText').textContent = `${done} / ${packItems.length} (${pct}%)`;
    document.getElementById('packProgressBar').style.width = `${pct}%`;

    PACK_CATS.forEach((c) => {
      const items = packItems.filter((i) => i.cat === c.key);
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<h3 style="margin:0 0 8px;font-size:15px;font-weight:800;color:var(--navy);">${esc(c.title)}</h3><ul class="check-list"></ul>`;
      const ul = card.querySelector('ul');

      items.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'check-row';
        li.innerHTML = `
          <label class="check-label">
            <input type="checkbox" class="check-box" ${item.done ? 'checked' : ''} />
            <span>
              <span class="check-text ${item.done ? 'is-done' : ''}">${esc(item.text)}</span>
              ${item.note ? `<span class="check-note">${esc(item.note)}</span>` : ''}
            </span>
          </label>
          ${item.buy ? `<a href="https://www.coupang.com/np/search?q=${encodeURIComponent(item.buy)}" target="_blank" rel="noopener noreferrer" class="buy-chip" aria-label="쿠팡에서 ${esc(item.buy)} 검색">쿠팡 ↗</a>` : ''}
          <button type="button" class="del-icon-btn" aria-label="삭제">✕</button>
        `;
        li.querySelector('input').addEventListener('change', (e) => {
          item.done = e.target.checked;
          saveJSON(KEYS.pack, packItems);
          renderPacking();
          renderHome();
        });
        li.querySelector('button').addEventListener('click', () => {
          const origIdx = packItems.findIndex((p) => p.id === item.id);
          const snapshot = { ...item };
          packItems = packItems.filter((p) => p.id !== item.id);
          saveJSON(KEYS.pack, packItems);
          renderPacking();
          renderHome();
          showToast('준비물을 삭제했습니다', () => {
            packItems.splice(origIdx, 0, snapshot);
            saveJSON(KEYS.pack, packItems);
            renderPacking();
            renderHome();
          });
        });
        ul.appendChild(li);
      });
      grid.appendChild(card);
    });
  }

  document.getElementById('packForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = document.getElementById('packCatSelect').value;
    const input = document.getElementById('packInput');
    const text = input.value.trim();
    if (!text) return;
    packItems.push({ id: Date.now(), cat, text, done: false });
    saveJSON(KEYS.pack, packItems);
    input.value = '';
    renderPacking();
    renderHome();
    showToast('준비물이 추가되었습니다');
  });

  // =======================================================================
  // BUDGET WALLET (USD/KRW Dual, Edit, Filter, Undo Delete, CSV Export)
  // =======================================================================
  function getRemainingTripDays() {
    const active = getActiveDateStr();
    const item = SCHEDULE_MAP[active];
    if (item) return Math.max(1, SCHEDULE.length - item.idx);
    return SCHEDULE.length;
  }

  function renderBudget() {
    document.getElementById('totalBudgetInput').value = totalBudgetUsd;
    document.getElementById('exchangeRateInput').value = exchangeRate;

    const spentUsd = expenses.filter((e) => e.currency === 'USD').reduce((s, e) => s + e.amount, 0);
    const spentKrw = expenses.filter((e) => e.currency === 'KRW').reduce((s, e) => s + e.amount, 0);
    const remainUsd = totalBudgetUsd - spentUsd;
    const pct = totalBudgetUsd > 0 ? Math.min(100, Math.round((spentUsd / totalBudgetUsd) * 100)) : 0;
    const remDays = getRemainingTripDays();
    const dailyAllowance = remainUsd > 0 ? Math.floor(remainUsd / remDays) : 0;

    const remEl = document.getElementById('budgetRemaining');
    remEl.textContent = `${remainUsd < 0 ? '-' : ''}$${Math.abs(remainUsd).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
    remEl.style.color = remainUsd < 0 ? '#FDA4AF' : '#FDE68A';

    document.getElementById('budgetRemainingKrw').textContent =
      `약 ₩${Math.round(Math.max(0, remainUsd) * exchangeRate).toLocaleString()} · 남은 ${remDays}일 하루 약 $${dailyAllowance}`;
    document.getElementById('budgetPctChip').textContent = `${pct}% 사용`;
    document.getElementById('budgetProgressBar').style.width = `${pct}%`;

    document.getElementById('budgetSpentUsd').textContent =
      `$${spentUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
    document.getElementById('budgetTotalDisplay').textContent = `$${totalBudgetUsd.toLocaleString()}`;
    document.getElementById('budgetSpentKrw').textContent = `₩${spentKrw.toLocaleString()}`;

    // Category Bars (USD)
    const bars = document.getElementById('categoryBars');
    bars.innerHTML = '';
    BUDGET_CATS.forEach((cat) => {
      const sum = expenses.filter((e) => e.currency === 'USD' && e.cat === cat).reduce((s, e) => s + e.amount, 0);
      const cpct = spentUsd > 0 ? Math.round((sum / spentUsd) * 100) : 0;
      const row = document.createElement('div');
      row.className = 'bar-row';
      row.innerHTML = `
        <div class="bar-head">
          <span style="color:var(--navy);">${esc(cat)}</span>
          <span class="tabular" style="color:var(--text-sub);">$${sum.toLocaleString(undefined, { maximumFractionDigits: 2 })} (${cpct}%)</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${cpct}%"></div></div>
      `;
      bars.appendChild(row);
    });

    // History List with Currency Filter
    const list = document.getElementById('expenseList');
    const filtered = expenses.filter((e) => expFilter === 'ALL' || e.currency === expFilter);
    document.getElementById('expenseCount').textContent = `${filtered.length}건`;
    list.innerHTML = '';

    if (!filtered.length) {
      list.innerHTML =
        '<li style="padding:22px 0;text-align:center;font-size:13.5px;color:var(--text-muted);">기록된 지출이 없습니다. 위에서 첫 내역을 추가해 보세요!</li>';
      return;
    }

    filtered
      .slice()
      .reverse()
      .forEach((exp) => {
        const li = document.createElement('li');
        li.className = 'exp-row';
        const amtStr =
          exp.currency === 'USD'
            ? `$${exp.amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}`
            : `₩${exp.amount.toLocaleString()}`;
        const subKrw =
          exp.currency === 'USD'
            ? `<div style="font-size:11px;color:var(--text-muted);text-align:right;">약 ₩${Math.round(exp.amount * exchangeRate).toLocaleString()}</div>`
            : '';

        li.innerHTML = `
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="status-chip ${exp.currency === 'USD' ? 'coral' : 'teal'}" style="padding:1px 7px;font-size:10.5px;">${exp.currency}</span>
              <span style="font-size:11.5px;font-weight:600;color:var(--text-muted);">${esc(exp.date)}</span>
              <span style="font-size:11.5px;font-weight:700;color:var(--text-sub);">${esc(exp.cat)}</span>
            </div>
            <div style="margin-top:3px;font-size:14.5px;font-weight:700;color:var(--navy);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(exp.item)}</div>
          </div>
          <div class="exp-actions">
            <div style="margin-right:4px;">
              <div class="font-display" style="font-size:15.5px;font-weight:800;color:var(--navy);text-align:right;">${amtStr}</div>
              ${subKrw}
            </div>
            <button type="button" class="del-icon-btn edit-exp-btn" aria-label="수정" style="color:var(--text-sub);">✎</button>
            <button type="button" class="del-icon-btn remove-exp-btn" aria-label="삭제">✕</button>
          </div>
        `;
        li.querySelector('.edit-exp-btn').addEventListener('click', () => openEditExpense(exp));
        li.querySelector('.remove-exp-btn').addEventListener('click', () => {
          const origIdx = expenses.findIndex((e) => e.id === exp.id);
          const snapshot = { ...exp };
          expenses = expenses.filter((e) => e.id !== exp.id);
          saveJSON(KEYS.expenses, expenses);
          renderBudget();
          renderHome();
          showToast('지출 내역을 삭제했습니다', () => {
            expenses.splice(origIdx, 0, snapshot);
            saveJSON(KEYS.expenses, expenses);
            renderBudget();
            renderHome();
          });
        });
        list.appendChild(li);
      });
  }

  document.getElementById('totalBudgetInput').addEventListener('change', (e) => {
    totalBudgetUsd = Math.max(0, Number(e.target.value) || 0);
    saveJSON(KEYS.budget, totalBudgetUsd);
    renderBudget();
    renderHome();
  });

  document.getElementById('exchangeRateInput').addEventListener('change', (e) => {
    exchangeRate = Math.max(500, Number(e.target.value) || 1330);
    saveJSON(KEYS.rate, exchangeRate);
    renderBudget();
    updateTipCalc();
  });

  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCurrency = btn.dataset.curr;
      document.querySelectorAll('.curr-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  document.querySelectorAll('.exp-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      expFilter = btn.dataset.expFilter;
      document.querySelectorAll('.exp-filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderBudget();
    });
  });

  document.getElementById('expenseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('expDate').value || getActiveDateStr();
    const cat = document.getElementById('expCat').value;
    const item = document.getElementById('expItem').value.trim();
    const amount = parseFloat(document.getElementById('expAmount').value);
    if (!item || isNaN(amount) || amount <= 0) return;

    expenses.push({ id: Date.now(), currency: selectedCurrency, date, cat, item, amount });
    saveJSON(KEYS.expenses, expenses);
    document.getElementById('expItem').value = '';
    document.getElementById('expAmount').value = '';
    renderBudget();
    renderHome();
    showToast('지출 내역이 저장되었습니다');
  });

  // Edit Expense Modal
  const editExpModal = document.getElementById('editExpenseModal');
  function openEditExpense(exp) {
    document.getElementById('editExpId').value = exp.id;
    document.getElementById('editExpCurr').value = exp.currency;
    document.getElementById('editExpDate').value = exp.date;
    document.getElementById('editExpCat').value = exp.cat;
    document.getElementById('editExpItem').value = exp.item;
    document.getElementById('editExpAmount').value = exp.amount;
    editExpModal.classList.remove('hidden');
    lockBodyScroll();
  }
  function closeEditExpense() {
    if (editExpModal.classList.contains('hidden')) return;
    editExpModal.classList.add('hidden');
    unlockBodyScroll();
  }
  document.getElementById('closeEditExpBtn').addEventListener('click', closeEditExpense);
  editExpModal.addEventListener('click', (e) => {
    if (e.target === editExpModal) closeEditExpense();
  });
  document.getElementById('editExpenseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = Number(document.getElementById('editExpId').value);
    const target = expenses.find((ex) => ex.id === id);
    if (!target) return;
    const amt = parseFloat(document.getElementById('editExpAmount').value);
    if (isNaN(amt) || amt <= 0) return;

    target.currency = document.getElementById('editExpCurr').value;
    target.date = document.getElementById('editExpDate').value;
    target.cat = document.getElementById('editExpCat').value;
    target.item = document.getElementById('editExpItem').value.trim();
    target.amount = amt;

    saveJSON(KEYS.expenses, expenses);
    renderBudget();
    renderHome();
    closeEditExpense();
    showToast('지출 내역을 수정했습니다');
  });

  // Export CSV (Excel UTF-8 BOM safe)
  document.getElementById('exportCsvBtn').addEventListener('click', () => {
    if (!expenses.length) {
      showToast('내보낼 지출 내역이 없습니다');
      return;
    }
    const header = ['날짜', '통화', '분류', '내역', '금액'];
    const rows = expenses.map((e) => [
      e.date,
      e.currency,
      e.cat,
      `"${String(e.item).replace(/"/g, '""')}"`,
      e.amount
    ]);
    const csv = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ku-la-2027-expenses-${getActiveDateStr()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV 파일을 저장했습니다');
  });

  // =======================================================================
  // SETTINGS, LA PREVIEW & JSON BACKUP / RESTORE
  // =======================================================================
  const settingsModal = document.getElementById('settingsModal');
  function openSettings() {
    settingsModal.classList.remove('hidden');
    lockBodyScroll();
  }
  function closeSettings() {
    if (settingsModal.classList.contains('hidden')) return;
    settingsModal.classList.add('hidden');
    unlockBodyScroll();
  }
  document.getElementById('openSettingsBtn').addEventListener('click', openSettings);
  document.getElementById('closeSettingsBtn').addEventListener('click', closeSettings);
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) closeSettings();
  });

  // Populate LA Preview Selector & Wishlist Date Selector
  const previewSelect = document.getElementById('previewDaySelect');
  const wlDateSelect = document.getElementById('wlDateIn');
  SCHEDULE.forEach((s, idx) => {
    const label = `Day ${idx + 1} · ${s.date.slice(5).replace('-', '.')} (${s.dow}) ${s.short}`;
    const opt = document.createElement('option');
    opt.value = s.date;
    opt.textContent = label;
    previewSelect.appendChild(opt);

    const opt2 = document.createElement('option');
    opt2.value = s.date;
    opt2.textContent = label;
    wlDateSelect.appendChild(opt2);
  });
  previewSelect.value = loadJSON(KEYS.previewDate, '');
  previewSelect.addEventListener('change', () => {
    saveJSON(KEYS.previewDate, previewSelect.value);
    renderHome();
    renderSchedule();
    renderBudget();
    showToast(previewSelect.value ? 'LA 현지 미리보기를 적용했어요' : '실제 날짜 모드로 돌아왔어요');
  });

  function buildBackupPayload() {
    const memos = {};
    SCHEDULE.forEach((s) => {
      const m = getDayMemo(s.date);
      if (m) memos[s.date] = m;
    });
    return {
      app: 'KU_LA_2027',
      version: 2,
      exportedAt: new Date().toISOString(),
      todos,
      todosVer: TODOS_VER,
      packItems,
      packVer: PACK_VER,
      totalBudgetUsd,
      exchangeRate,
      expenses,
      emergency,
      wishlist,
      memos
    };
  }

  function applyBackupPayload(raw) {
    const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!data || data.app !== 'KU_LA_2027') {
      throw new Error('올바른 KU LA 2027 백업 데이터가 아닙니다.');
    }
    if (Array.isArray(data.todos)) { todos = upgradeTodos(data.todos, data.todosVer); saveJSON(KEYS.todos, todos); }
    if (Array.isArray(data.packItems)) { packItems = dropRemovedPack(upgradePack(data.packItems, data.packVer)); saveJSON(KEYS.pack, packItems); }
    if (typeof data.totalBudgetUsd === 'number') { totalBudgetUsd = data.totalBudgetUsd; saveJSON(KEYS.budget, totalBudgetUsd); }
    if (typeof data.exchangeRate === 'number') { exchangeRate = data.exchangeRate; saveJSON(KEYS.rate, exchangeRate); }
    if (Array.isArray(data.expenses)) { expenses = data.expenses; saveJSON(KEYS.expenses, expenses); }
    if (data.emergency && typeof data.emergency === 'object') {
      emergency = { ...DEFAULT_EMERGENCY, ...data.emergency };
      saveJSON(KEYS.emergency, emergency);
    }
    if (Array.isArray(data.wishlist)) {
      wishlist = data.wishlist;
      saveJSON(KEYS.wishlist, wishlist);
    }
    if (data.memos && typeof data.memos === 'object') {
      SCHEDULE.forEach((s) => setDayMemo(s.date, data.memos[s.date] || ''));
    }
    renderAll();
  }

  document.getElementById('backupDownloadBtn').addEventListener('click', () => {
    const json = JSON.stringify(buildBackupPayload(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ku-la-2027-backup-${getDateStrInTZ('Asia/Seoul')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('백업 파일(.json)을 저장했습니다');
  });

  document.getElementById('backupCopyBtn').addEventListener('click', async () => {
    const json = JSON.stringify(buildBackupPayload());
    try {
      await navigator.clipboard.writeText(json);
      showToast('백업 텍스트를 복사했습니다 (카톡 나에게 보내기 추천)');
    } catch {
      document.getElementById('restoreText').value = json;
      showToast('아래 입력창에 백업 텍스트를 채웠습니다. 복사해 두세요.');
    }
  });

  document.getElementById('restoreFileInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        applyBackupPayload(reader.result);
        closeSettings();
        showToast('백업 파일에서 데이터를 복원했습니다!');
      } catch (err) {
        showToast(err.message || '복원에 실패했습니다');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('restoreApplyBtn').addEventListener('click', () => {
    const txt = document.getElementById('restoreText').value.trim();
    if (!txt) {
      showToast('복원할 JSON 텍스트를 붙여넣어 주세요');
      return;
    }
    try {
      applyBackupPayload(txt);
      document.getElementById('restoreText').value = '';
      closeSettings();
      showToast('데이터를 성공적으로 복원했습니다!');
    } catch (err) {
      showToast(err.message || 'JSON 형식이 올바르지 않습니다');
    }
  });

  // =======================================================================
  // KEYBOARD SHORTCUTS (Desktop Convenience)
  // =======================================================================
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeImmModal();
      closeSettings();
      closeEditExpense();
      return;
    }
    if (activeModalIdx !== null && document.activeElement !== memoInput) {
      if (e.key === 'ArrowLeft' && activeModalIdx > 0) openModal(activeModalIdx - 1);
      if (e.key === 'ArrowRight' && activeModalIdx < SCHEDULE.length - 1) openModal(activeModalIdx + 1);
    }
  });

  // =======================================================================
  // PWA SERVICE WORKER & ONLINE/OFFLINE INDICATOR
  // =======================================================================
  function updateNetworkPill() {
    const pill = document.getElementById('netStatusPill');
    const text = document.getElementById('netStatusText');
    if (navigator.onLine) {
      pill.classList.remove('is-offline');
      text.textContent = '오프라인 OK';
    } else {
      pill.classList.add('is-offline');
      text.textContent = '오프라인 모드';
    }
  }
  window.addEventListener('online', updateNetworkPill);
  window.addEventListener('offline', updateNetworkPill);

  let deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    document.getElementById('pwaInstallBtn').classList.remove('hidden');
  });

  document.getElementById('pwaInstallBtn').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById('pwaInstallBtn').classList.add('hidden');
    if (outcome === 'accepted') showToast('홈 화면에 앱이 설치되었습니다!');
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    // 새 버전이 설치되면 한 번 새로고침 (첫 설치 때는 제외)
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
    }
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      // 홈 화면 앱을 다시 열 때마다 새 버전 확인
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
    }).catch(() => {});
  }

  // =======================================================================
  // INITIALIZE
  // =======================================================================
  function renderAll() {
    updateClocks();
    updateNetworkPill();
    renderHome();
    renderSchedule();
    renderWishlist();
    renderImmigration();
    renderEmergency();
    renderWeekends();
    updateTipCalc();
    renderTodos();
    renderPacking();
    renderBudget();
  }

  window.addEventListener('DOMContentLoaded', () => {
    // Auto-default expense date to today (instead of hardcoded 2027-01-07)
    document.getElementById('expDate').value = getActiveDateStr();
    renderAll();
    setInterval(updateClocks, 15000);
    // 짐 시뮬레이션에서 돌아오면 짐 싸기 화면을 바로 열기
    if (location.hash === '#pack') {
      switchTab('check');
      document.getElementById('checkTabPack').click();
      history.replaceState(null, '', location.pathname);
    }
  });
})();
