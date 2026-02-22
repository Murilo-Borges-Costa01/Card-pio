// ── SVG icon helpers ──────────────────────────
    const SVG_PENCIL = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"/></svg>';
    const SVG_TRASH = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>';
    const SVG_PLATE = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-1.5.75a3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m15-3.379a48.474 48.474 0 0 0-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 0 1 6 13.12"/></svg>';
    const SVG_GIFT = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"/></svg>';
    const SVG_PLUS = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>';

    // ── State ─────────────────────────────────────
    const STORAGE_KEY = 'cardapio-items';
    let items = [];
    let deleteTargetId = null;

    function loadItems() {
      try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
      } catch { return []; }
    }

    function saveItems() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }

    function genId() {
      return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
    }

    function getByCategory(cat) {
      return items.filter(i => i.category === cat);
    }

    // ── Tabs ──────────────────────────────────────
    const tabAlmoco = document.getElementById('tab-almoco');
    const tabLanche = document.getElementById('tab-lanche');
    const panelAlmoco = document.getElementById('panel-almoco');
    const panelLanche = document.getElementById('panel-lanche');

    function switchTab(tab) {
      const isAlmoco = tab === 'almoco';
      tabAlmoco.setAttribute('aria-selected', isAlmoco);
      tabLanche.setAttribute('aria-selected', !isAlmoco);
      panelAlmoco.classList.toggle('active', isAlmoco);
      panelLanche.classList.toggle('active', !isAlmoco);
    }

    tabAlmoco.addEventListener('click', () => switchTab('almoco'));
    tabLanche.addEventListener('click', () => switchTab('lanche'));

    // ── Render ────────────────────────────────────
    function render() {
      renderCategory('almoco');
      renderCategory('lanche');
    }

    function renderCategory(cat) {
      const list = document.getElementById('list-' + cat);
      const count = document.getElementById('count-' + cat);
      const badge = document.getElementById('badge-' + cat);
      const catItems = getByCategory(cat);

      const n = catItems.length;
      count.textContent = n + (n === 1 ? ' item' : ' itens');

      if (n > 0) {
        badge.style.display = 'inline-flex';
        badge.textContent = n;
      } else {
        badge.style.display = 'none';
      }

      if (n === 0) {
        const emptyIcon = cat === 'almoco' ? SVG_PLATE : SVG_GIFT;
        const catLabel = cat === 'almoco' ? 'almoco' : 'lanche';
        list.innerHTML = `
          <div class="empty">
            <div class="empty-icon">${emptyIcon}</div>
            <div class="empty-title">Nenhum item cadastrado</div>
            <div class="empty-desc">Comece adicionando o primeiro item ao ${catLabel}.</div>
            <button class="btn btn-outline" onclick="openAddDialog('${cat}')">
              ${SVG_PLUS}
              Adicionar primeiro item
            </button>
          </div>
        `;
        return;
      }

      let html = '<div class="cards-grid">';
      for (const item of catItems) {
        const priceHtml = item.price
          ? `<span class="card-price">R$ ${escHtml(item.price)}</span>`
          : '';
        html += `
          <div class="card">
            <div class="card-body">
              <div class="card-top">
                <span class="card-name">${escHtml(item.name)}</span>
                ${priceHtml}
              </div>
              <p class="card-desc">${escHtml(item.description)}</p>
            </div>
            <div class="card-actions">
              <button class="btn btn-ghost-icon" onclick="openEditDialog('${item.id}')" aria-label="Editar ${escAttr(item.name)}">
                ${SVG_PENCIL}
              </button>
              <button class="btn btn-ghost-icon danger" onclick="openDeleteDialog('${item.id}')" aria-label="Excluir ${escAttr(item.name)}">
                ${SVG_TRASH}
              </button>
            </div>
          </div>
        `;
      }
      html += '</div>';
      list.innerHTML = html;
    }

    function escHtml(str) {
      const el = document.createElement('span');
      el.textContent = str;
      return el.innerHTML;
    }
    function escAttr(str) {
      return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    // ── Form Dialog ───────────────────────────────
    const formOverlay = document.getElementById('form-overlay');
    const formTitle = document.getElementById('form-title');
    const formSubtitle = document.getElementById('form-subtitle');
    const formId = document.getElementById('form-id');
    const formCategory = document.getElementById('form-category');
    const formName = document.getElementById('form-name');
    const formDesc = document.getElementById('form-desc');
    const formPrice = document.getElementById('form-price');
    const formSubmitBtn = document.getElementById('form-submit-btn');

    function openAddDialog(cat) {
      const catLabel = cat === 'almoco' ? 'Almoco' : 'Lanche';
      formTitle.textContent = 'Novo Item - ' + catLabel;
      formSubtitle.textContent = 'Preencha as informacoes do novo item.';
      formSubmitBtn.textContent = 'Adicionar';
      formId.value = '';
      formCategory.value = cat;
      formName.value = '';
      formDesc.value = '';
      formPrice.value = '';
      formOverlay.classList.add('open');
      setTimeout(() => formName.focus(), 100);
    }

    function openEditDialog(id) {
      const item = items.find(i => i.id === id);
      if (!item) return;
      formTitle.textContent = 'Editar Item';
      formSubtitle.textContent = 'Atualize as informacoes do item abaixo.';
      formSubmitBtn.textContent = 'Salvar';
      formId.value = item.id;
      formCategory.value = item.category;
      formName.value = item.name;
      formDesc.value = item.description;
      formPrice.value = item.price;
      formOverlay.classList.add('open');
      setTimeout(() => formName.focus(), 100);
    }

    function closeFormDialog() {
      formOverlay.classList.remove('open');
    }

    function handleFormSubmit(e) {
      e.preventDefault();
      const name = formName.value.trim();
      if (!name) return;

      const id = formId.value;
      const cat = formCategory.value;
      const desc = formDesc.value.trim();
      const price = formPrice.value.trim();

      if (id) {
        const item = items.find(i => i.id === id);
        if (item) {
          item.name = name;
          item.description = desc;
          item.price = price;
        }
      } else {
        items.push({
          id: genId(),
          name,
          description: desc,
          price,
          category: cat,
          createdAt: Date.now()
        });
      }

      saveItems();
      render();
      closeFormDialog();
    }

    // ── Delete Dialog ─────────────────────────────
    const deleteOverlay = document.getElementById('delete-overlay');
    const deleteItemNameEl = document.getElementById('delete-item-name');

    function openDeleteDialog(id) {
      const item = items.find(i => i.id === id);
      if (!item) return;
      deleteTargetId = id;
      deleteItemNameEl.textContent = item.name;
      deleteOverlay.classList.add('open');
    }

    function closeDeleteDialog() {
      deleteOverlay.classList.remove('open');
      deleteTargetId = null;
    }

    function confirmDelete() {
      if (deleteTargetId) {
        items = items.filter(i => i.id !== deleteTargetId);
        saveItems();
        render();
      }
      closeDeleteDialog();
    }

    // ── Close dialogs on overlay click ────────────
    formOverlay.addEventListener('click', (e) => {
      if (e.target === formOverlay) closeFormDialog();
    });
    deleteOverlay.addEventListener('click', (e) => {
      if (e.target === deleteOverlay) closeDeleteDialog();
    });

    // ── Close dialogs on Escape key ───────────────
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (formOverlay.classList.contains('open')) closeFormDialog();
        if (deleteOverlay.classList.contains('open')) closeDeleteDialog();
      }
    });

    // ── Init ──────────────────────────────────────
    items = loadItems();
    render();