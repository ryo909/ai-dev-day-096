import './style.css';

const PROFILE = {
  "day": "Day096",
  "title": "Wall Fit Paper Template",
  "description": "壁に飾る前に、額・棚・穴位置・避けたい場所を紙型として試すツール",
  "genre": "productivity",
  "theme": "Custom",
  "story_summary": "壁に穴を開ける前、位置や高さが合うか不安な時 / 穴を開ける前に、位置・高さ・干渉を小さく確認できる。",
  "tool_name": "Wall Fit Paper Template",
  "core_action": "spatial_template_preview",
  "twist": "壁に開ける前の不安が、貼って眺める紙型に変わる。",
  "one_sentence": "壁に飾る前に、額・棚・穴位置・避けたい場所を紙型として試すツール",
  "display_name_ja": "壁かけ紙型メーカー",
  "purpose_line_ja": "壁に飾る前に、額・棚・穴位置・避けたい場所を紙型として試すツールです。",
  "use_case_line_ja": "壁に穴を開ける前、位置や高さが合うか不安な時に使います。",
  "how_it_works_line_ja": "紙型プレビューと安全余白を見る。",
  "simple_steps_ja": [
    "項目を入れる",
    "追加や編集をする",
    "結果を見る"
  ],
  "one_line_concept": "壁に飾る前に、額・棚・穴位置・避けたい場所を紙型として試すツール",
  "value_category": "たまに使う実用",
  "target_moment": "壁に穴を開ける前、位置や高さが合うか不安な時",
  "user_pain": "実物を持って測っても、中心線や穴位置がずれて、やり直しが怖い。",
  "current_workaround": "メジャーで測る、マスキングテープを貼る、誰かに持ってもらう、感覚で決める。",
  "why_this_wins": "壁幅、高さ、飾る物の寸法、穴位置、避けたいスイッチや家具を入れると、貼って試せる紙型プレビューになる。",
  "primary_payoff": "穴を開ける前に、位置・高さ・干渉を小さく確認できる。",
  "repeat_reason": "飾る物、壁、家具配置が毎回違うから。",
  "first_20_seconds_flow": [
    "壁サイズと飾る物の寸法を入力する",
    "穴位置と避けたい場所を追加する",
    "紙型プレビューと安全余白を見る"
  ],
  "input_model": "wall_object_hole_obstacle_rows",
  "tool_shape": "寸法紙型プレビューキャンバス",
  "practical_use_requirements": {
    "free_input": true,
    "sample_as_starting_point": true,
    "user_can_add_items": true,
    "user_can_edit_items": true,
    "user_can_delete_items": true,
    "result_changes_with_input": true,
    "fixed_default_choices_only_forbidden": true
  },
  "output_artifact": "壁かけ紙型プレビューと穴位置メモ",
  "empty_state_value": "A4ポスターとフックのサンプルを編集すると、紙型と穴位置がすぐ動く。",
  "delight_hook": "壁に開ける前の不安が、貼って眺める紙型に変わる。",
  "share_hook": "家族に確認してもらう配置プレビューとして送れる。",
  "interaction_hook": "最初の20秒で入力に応じた結果が変わる",
  "capture_hook": "壁面キャンバスに紙型の輪郭と穴位置が出て、スイッチや家具の避け枠だけ薄赤く重なる画面",
  "media_ready_score": 5,
  "build_to_value_ratio": 4,
  "problem_family": "wall_object_fit_template",
  "input_mode": "dimension_and_obstacle_inputs",
  "interaction_pattern": "canvas_fit_preview",
  "output_mode": "paper_template_overlay",
  "output_label": "壁の紙型プレビューです",
  "visual_shape": "wall_template_canvas",
  "emotional_payoff": "穴あけ前の怖さが減る",
  "social_angle": "utility",
  "visual_hook": "壁面キャンバスに紙型の輪郭と穴位置が出て、スイッチや家具の避け枠だけ薄赤く重なる画面",
  "source_batch_id": "batch-093-099",
  "family": "wall_object_fit_template",
  "mechanic": "canvas_fit_preview",
  "input_style": "dimension_and_obstacle_inputs",
  "output_style": "paper_template_overlay",
  "audience_promise": "穴を開ける前に、位置・高さ・干渉を小さく確認できる。",
  "publish_hook": "壁幅、高さ、飾る物の寸法、穴位置、避けたいスイッチや家具を入れると、貼って試せる紙型プレビューになる。",
  "engine": "brief_locked_rows",
  "interaction_archetype": "canvas_fit_preview",
  "page_archetype": "dimension_editor_with_wall_canvas",
  "ui_variant": "layout",
  "intro_variant": "wall_template",
  "interaction_model": "editable_wall_objects_to_paper_template",
  "primary_layout": "dimension_editor_with_wall_canvas",
  "result_presentation_style": "wall_template_overlay_and_hole_notes",
  "palette_motif": "壁紙型オリーブ",
  "main_cta": "穴を開ける前で試す",
  "input_panel_title": "壁・飾る物・避ける場所を足す",
  "sample_panel_title": "ポスター配置で試す",
  "guide_panel_title": "穴位置の見どころ",
  "hero_panel_label": "貼って試す紙型",
  "output_shape": "wall_template_canvas",
  "state_model": "canvas_fit_preview_state",
  "core_loop": "dimension_and_obstacle_inputs -> canvas_fit_preview -> paper_template_overlay",
  "component_pack": "wall_template_canvas+paper_template_overlay",
  "scaffold_id": "locked_brief_workbench",
  "single_shot_text_generator": false,
  "original_twist": "壁に開ける前の不安が、貼って眺める紙型に変わる。",
  "original_one_sentence": "壁に飾る前に、額・棚・穴位置・避けたい場所を紙型として試すツール",
  "enhancement_source": "",
  "enhancement_candidate_id": "",
  "enhancement_adopted": false,
  "kill_condition": [
    "使う瞬間が一文で言えない",
    "結果物が入力に応じて変わらない",
    "既存ツールの見た目差分だけになる"
  ],
  "plan_scores": {
    "moment_clarity": 5,
    "value_speed": 4,
    "workaround_advantage": 5,
    "output_strength": 5,
    "repeatability": 4,
    "delight_shareability": 5,
    "build_efficiency": 4
  },
  "portfolio_decision": "Pass",
  "biggest_weakness": "実寸印刷までやると重くなる",
  "revision_note": "印刷精度は狙わず、画面上の寸法感と穴位置メモに絞る。",
  "revise_priorities": [],
  "adopted_next_batch_complexity": false,
  "adopted_next_batch_components": false,
  "adopted_next_batch_enhancement": false,
  "next_batch_plan_source": "",
  "next_batch_slot": null,
  "next_batch_recommended_components": [],
  "next_batch_recommended_enhancement": false,
  "keywords": [
    "たまに使う実用",
    "寸法紙型プレビューキャンバス",
    "wall_object_fit_template"
  ],
  "repo_name": "ai-dev-day-096",
  "pages_url": "https://ryo909.github.io/ai-dev-day-096/",
  "youtube_enabled": false,
  "build_config": {
    "ui_variant": "layout",
    "intro_variant": "wall_template",
    "interaction_model": "editable_wall_objects_to_paper_template",
    "primary_layout": "dimension_editor_with_wall_canvas",
    "result_presentation_style": "wall_template_overlay_and_hole_notes",
    "palette_motif": "壁紙型オリーブ",
    "main_cta": "穴を開ける前で試す",
    "input_panel_title": "壁・飾る物・避ける場所を足す",
    "sample_panel_title": "ポスター配置で試す",
    "guide_panel_title": "穴位置の見どころ",
    "hero_panel_label": "貼って試す紙型",
    "output_label": "壁の紙型プレビューです",
    "theme": {
      "a": "#5d7c2d",
      "b": "#9fb33d",
      "bg": "#f6f8ef",
      "panel": "#ffffff",
      "ink": "#26301f"
    },
    "fields": [
      {
        "key": "object",
        "label": "飾る物",
        "placeholder": "A4ポスター"
      },
      {
        "key": "w",
        "label": "幅cm",
        "placeholder": "30"
      },
      {
        "key": "h",
        "label": "高さcm",
        "placeholder": "42"
      },
      {
        "key": "x",
        "label": "左からcm",
        "placeholder": "55"
      },
      {
        "key": "y",
        "label": "床からcm",
        "placeholder": "135"
      },
      {
        "key": "avoid",
        "label": "避ける物",
        "placeholder": "スイッチ"
      }
    ],
    "sample": [
      {
        "object": "A4ポスター",
        "w": "30",
        "h": "42",
        "x": "52",
        "y": "138",
        "avoid": "スイッチ"
      },
      {
        "object": "小さな棚",
        "w": "45",
        "h": "18",
        "x": "98",
        "y": "112",
        "avoid": "カーテン"
      }
    ],
    "options": {}
  }
};
let rows = structuredClone(PROFILE.build_config.sample);

const byId = (id) => document.getElementById(id);
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const num = (value, fallback = 0) => {
  const n = Number(String(value ?? '').replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : fallback;
};

function boot() {
  byId('sampleFillBtn')?.addEventListener('click', () => {
    rows = structuredClone(PROFILE.build_config.sample);
    render();
  });
  byId('addRowBtn')?.addEventListener('click', () => {
    const row = {};
    PROFILE.build_config.fields.forEach((field) => { row[field.key] = ''; });
    rows.push(row);
    render();
  });
  render();
}

function render() {
  renderEditor();
  renderResult();
  updateCaptureReady();
}

function renderEditor() {
  const root = byId('rowEditor');
  root.innerHTML = rows.map((row, index) => `
    <article class="edit-row">
      <div class="edit-grid">
        ${PROFILE.build_config.fields.map((field) => `
          <label>
            <span>${esc(field.label)}</span>
            <input data-row="${index}" data-key="${esc(field.key)}" value="${esc(row[field.key])}" placeholder="${esc(field.placeholder)}">
          </label>
        `).join('')}
      </div>
      <button class="tiny-btn" data-delete="${index}">削除</button>
    </article>
  `).join('') || '<div class="empty-state">項目を追加すると、ここから入力できます。</div>';
  root.querySelectorAll('input[data-row]').forEach((input) => {
    input.addEventListener('input', () => {
      rows[Number(input.dataset.row)][input.dataset.key] = input.value;
      renderResult();
      updateCaptureReady();
    });
  });
  root.querySelectorAll('[data-delete]').forEach((button) => {
    button.addEventListener('click', () => {
      rows.splice(Number(button.dataset.delete), 1);
      render();
    });
  });
}

function setHero(value) {
  byId('heroStat').textContent = value;
}

function setLead(value) {
  byId('resultLead').textContent = value;
}

function setStatus(items) {
  byId('statusStrip').innerHTML = items.map((item) => `
    <div class="status-chip"><span>${esc(item.label)}</span><strong>${esc(item.value)}</strong></div>
  `).join('');
}

function renderResult() {
  const zone = byId('briefResultZone');
  if (!rows.length) {
    setHero('未入力');
    setLead(PROFILE.empty_state_value);
    setStatus([{ label: '入力', value: '0件' }, { label: '状態', value: '追加待ち' }, { label: '結果', value: '未生成' }]);
    zone.innerHTML = '<div class="empty-state">自分の項目を追加すると、ここに結果が出ます。サンプルでも試せます。</div>';
    return;
  }
  switch (PROFILE.day) {
    case 'Day093': renderHandoff(zone); break;
    case 'Day094': renderRunway(zone); break;
    case 'Day095': renderPulse(zone); break;
    case 'Day096': renderWall(zone); break;
    case 'Day097': renderClock(zone); break;
    case 'Day098': renderReceipt(zone); break;
    case 'Day099': renderTable(zone); break;
    default: renderGeneric(zone); break;
  }
}

function renderHandoff(zone) {
  const unpacked = rows.filter((row) => !/済|ok|OK/i.test(row.packed || ''));
  setHero(`${unpacked.length}件未梱包`);
  setLead('今日会う順に、持つ袋と渡す相手だけを見ます。');
  setStatus([
    { label: '手渡し', value: `${rows.length}件` },
    { label: '未梱包', value: `${unpacked.length}件` },
    { label: '袋', value: `${new Set(rows.map((r) => r.bag).filter(Boolean)).size}個` }
  ]);
  zone.innerHTML = `
    <div class="route-map">
      <div class="route-line"></div>
      ${rows.map((row, i) => {
        const notPacked = !/済|ok|OK/i.test(row.packed || '');
        return `<div class="route-stop ${notPacked ? 'warn' : ''}">
          <span class="stop-dot">${i + 1}</span>
          <strong>${esc(row.place || '会う場所')}</strong>
          <p>${esc(row.item || '物')} → ${esc(row.person || '相手')}</p>
          <em>${esc(row.bag || '袋未定')} / ${notPacked ? 'まだ入れる' : '入っています'}</em>
        </div>`;
      }).join('')}
    </div>`;
}

function renderRunway(zone) {
  const limit = PROFILE.build_config.options.meetingMinutes || 30;
  let used = 0;
  const fit = [];
  const overflow = [];
  rows.forEach((row) => {
    const minutes = Math.max(1, num(row.minutes, 5));
    if (used + minutes <= limit || /はい|必須|must/i.test(row.must || '')) {
      fit.push({ ...row, minutes, start: used });
      used += minutes;
    } else {
      overflow.push({ ...row, minutes });
    }
  });
  setHero(`${Math.min(used, limit)}/${limit}分`);
  setLead('時間内に入る議題と、退避する議題を分けます。');
  setStatus([
    { label: '時間内', value: `${fit.length}件` },
    { label: '退避', value: `${overflow.length}件` },
    { label: '残り', value: `${Math.max(0, limit - used)}分` }
  ]);
  zone.innerHTML = `
    <div class="runway">
      <div class="runway-track">
        ${fit.map((row) => `<div class="runway-block" style="flex:${row.minutes}">
          <strong>${esc(row.topic || '議題')}</strong><span>${row.minutes}分 / ${esc(row.owner || '担当')}</span>
        </div>`).join('')}
      </div>
      <div class="overflow-stack">
        ${overflow.length ? overflow.map((row) => `<div class="overflow-card"><strong>${esc(row.topic || '議題')}</strong><span>${row.minutes}分を次回へ</span></div>`).join('') : '<div class="ok-card">退避議題なし。今日の時間に収まっています。</div>'}
      </div>
    </div>`;
}

function renderPulse(zone) {
  const action = (row) => {
    const used = num(row.used, 0);
    if (used <= 1 && !row.next) return '一時停止を確認';
    if (used <= 2 && /未定|なし/.test(row.next || '')) return '停止境界';
    if (used >= 6 || row.next) return '続ける理由あり';
    return '更新前に確認';
  };
  const pause = rows.filter((row) => /停止|境界/.test(action(row))).length;
  const total = rows.reduce((sum, row) => sum + num(row.cost, 0), 0);
  setHero(`${pause}件確認`);
  setLead('月額ではなく、使った日と次の予定を一緒に見ます。');
  setStatus([
    { label: '月額合計', value: `¥${total.toLocaleString()}` },
    { label: '停止確認', value: `${pause}件` },
    { label: 'サービス', value: `${rows.length}件` }
  ]);
  zone.innerHTML = `<div class="pulse-list">
    ${rows.map((row) => {
      const used = Math.max(0, num(row.used, 0));
      const pct = Math.min(100, used * 10);
      const label = action(row);
      return `<div class="pulse-row ${/停止|境界/.test(label) ? 'warn' : ''}">
        <div><strong>${esc(row.service || 'サービス')}</strong><span>¥${num(row.cost, 0).toLocaleString()} / 更新 ${esc(row.renewal || '未定')}</span></div>
        <div class="pulse-bar"><span style="width:${Math.max(8, pct)}%"></span></div>
        <em>${esc(label)}</em>
      </div>`;
    }).join('')}
  </div>`;
}

function renderWall(zone) {
  const maxX = 180;
  const maxY = 180;
  setHero(`${rows.length}型`);
  setLead('穴を開ける前に、紙型の輪郭と避けたい場所を重ねます。');
  setStatus([
    { label: '紙型', value: `${rows.length}枚` },
    { label: '避け枠', value: `${rows.filter((r) => r.avoid).length}件` },
    { label: '確認', value: '穴位置' }
  ]);
  zone.innerHTML = `<div class="wall-canvas">
    <div class="avoid-zone">スイッチ / 家具を避ける</div>
    ${rows.map((row, i) => {
      const w = Math.max(10, Math.min(45, num(row.w, 30) / 2));
      const h = Math.max(8, Math.min(42, num(row.h, 42) / 2.2));
      const x = Math.max(2, Math.min(82, num(row.x, 40) / maxX * 100));
      const y = Math.max(8, Math.min(76, 100 - num(row.y, 120) / maxY * 100));
      return `<div class="wall-item" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">
        <strong>${esc(row.object || '飾る物')}</strong>
        <span>穴: 左${esc(row.x || '?')}cm / 床${esc(row.y || '?')}cm</span>
      </div>`;
    }).join('')}
  </div>`;
}

function renderClock(zone) {
  const rest = PROFILE.build_config.options.restMinutes || 8;
  const totalWork = rows.reduce((sum, row) => sum + num(row.minutes, 0), 0);
  const total = totalWork + rest;
  const first = rows.find((row) => /低/.test(row.energy || '')) || rows[0];
  setHero(`${Math.min(30, total)}分`);
  setLead('片づけだけでなく、休憩を含めて今日戻す量を決めます。');
  setStatus([
    { label: '片づけ', value: `${totalWork}分` },
    { label: '休憩', value: `${rest}分` },
    { label: '最初', value: first?.zone || '未定' }
  ]);
  const segments = [...rows.map((r) => ({ label: r.zone || '場所', minutes: num(r.minutes, 0), cls: /低/.test(r.energy || '') ? 'soft' : '' })), { label: '休憩', minutes: rest, cls: 'rest' }];
  let start = 0;
  zone.innerHTML = `<div class="clock-layout">
    <div class="clock-face">
      ${segments.map((seg) => {
        const deg = total ? (seg.minutes / total) * 360 : 0;
        const html = `<div class="clock-seg ${seg.cls}" style="--start:${start}deg;--size:${deg}deg"></div>`;
        start += deg;
        return html;
      }).join('')}
      <div class="clock-center"><strong>30</strong><span>min reset</span></div>
    </div>
    <div class="clock-cards">
      ${rows.map((row) => `<div class="mini-card"><strong>${esc(row.zone || '場所')}</strong><span>${esc(row.tomorrow || '明日困る物')} / ${esc(row.energy || '体力')}</span></div>`).join('')}
    </div>
  </div>`;
}

function renderReceipt(zone) {
  const total = rows.reduce((sum, row) => sum + num(row.price, 0), 0);
  const payers = [...new Set(rows.map((row) => row.payer).filter(Boolean))];
  const per = payers.length ? Math.round(total / payers.length) : 0;
  setHero(`¥${total.toLocaleString()}`);
  setLead('金額だけでなく、内訳と軽い一言が一枚で送れます。');
  setStatus([
    { label: '合計', value: `¥${total.toLocaleString()}` },
    { label: '払った人', value: `${payers.length}人` },
    { label: '目安', value: `¥${per.toLocaleString()}/人` }
  ]);
  zone.innerHTML = `<div class="receipt-paper">
    <div class="receipt-title">GROUP TAB RECEIPT</div>
    ${rows.map((row) => `<div class="receipt-line"><span>${esc(row.item || '品目')}<small>${esc(row.memo || '')}</small></span><strong>¥${num(row.price, 0).toLocaleString()}</strong><em>${esc(row.payer || '未定')}</em></div>`).join('')}
    <div class="receipt-total"><span>合計</span><strong>¥${total.toLocaleString()}</strong></div>
    <p class="receipt-note">確認だけお願いします。細かい端数は次回のおやつで調整でもOK。</p>
  </div>`;
}

function renderTable(zone) {
  const riskCount = rows.filter((row) => /こぼ|ケーブル|広げ/.test(row.risk || '')).length;
  setHero(`${riskCount}注意`);
  setLead('始まってから動かす前に、卓上の余白と危ない重なりを見ます。');
  setStatus([
    { label: '置く物', value: `${rows.length}個` },
    { label: '注意', value: `${riskCount}個` },
    { label: '中央', value: '余白あり' }
  ]);
  const positions = [
    [14, 20], [58, 18], [38, 42], [72, 55], [18, 62], [48, 70]
  ];
  zone.innerHTML = `<div class="table-stage">
    <div class="table-empty">中央の余白</div>
    ${rows.map((row, i) => {
      const [x, y] = positions[i % positions.length];
      const warn = /こぼ|ケーブル|広げ/.test(row.risk || '');
      return `<div class="table-object ${warn ? 'warn' : ''}" style="left:${x}%;top:${y}%">
        <strong>${esc(row.object || '置く物')}</strong>
        <span>${esc(row.person || '')} / ${esc(row.risk || '通常')}</span>
      </div>`;
    }).join('')}
  </div>`;
}

function renderGeneric(zone) {
  setHero(`${rows.length}件`);
  setStatus([{ label: '入力', value: `${rows.length}件` }, { label: '状態', value: '反映済み' }, { label: '結果', value: '変化あり' }]);
  zone.innerHTML = rows.map((row) => `<div class="mini-card"><strong>${esc(Object.values(row)[0] || '項目')}</strong><span>${esc(Object.values(row).slice(1).join(' / '))}</span></div>`).join('');
}

function updateCaptureReady() {
  let marker = byId('captureReadyMarker');
  if (!marker) {
    marker = document.createElement('div');
    marker.id = 'captureReadyMarker';
    marker.hidden = true;
    document.body.appendChild(marker);
  }
  const ready = {
    title: Boolean(document.querySelector('[data-ready-role="title"]')),
    primaryCta: Boolean(document.querySelector('[data-ready-role="primary-cta"]')),
    identityBlock: Boolean(document.querySelector('[data-ready-role="identity-block"]')),
    startBlock: Boolean(document.querySelector('[data-ready-role="start-block"]')),
    outputPreview: Boolean(document.querySelector('[data-ready-role="output-preview"]')),
    resultVisible: Boolean(byId('briefResultZone')?.innerText?.trim())
  };
  ready.screenshotReady = Object.values(ready).every(Boolean);
  Object.entries(ready).forEach(([key, value]) => { marker.dataset[key] = String(value); });
  marker.textContent = JSON.stringify(ready);
  window.__CAPTURE_READY__ = ready;
}

boot();
