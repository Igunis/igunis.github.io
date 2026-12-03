(() => {
  const list = document.querySelector('[data-writing-list]');
  if (!list) return;

  const pageSize = 10;
  const rows = Array.from(list.querySelectorAll('[data-post-category]'));
  const filters = Array.from(list.querySelectorAll('[data-category]'));
  const listLabel = list.querySelector('[data-list-label]');
  const entryCount = list.querySelector('[data-entry-count]');
  const emptyState = list.querySelector('[data-filter-empty]');
  const pagination = list.querySelector('[data-pagination]');
  const pageNumbers = list.querySelector('[data-page-numbers]');
  const pageStatus = list.querySelector('[data-page-status]');
  const previousButton = list.querySelector('[data-page-prev]');
  const nextButton = list.querySelector('[data-page-next]');
  const categories = filters.map((button) => button.dataset.category);

  let activeCategory = 'All';
  let activePage = 1;

  const readUrlState = () => {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get('category');
    activeCategory = categories.includes(requestedCategory) ? requestedCategory : 'All';

    const requestedPage = Number.parseInt(params.get('page'), 10);
    activePage = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  };

  const updateUrl = () => {
    const url = new URL(window.location.href);

    if (activeCategory === 'All') url.searchParams.delete('category');
    else url.searchParams.set('category', activeCategory);

    if (activePage === 1) url.searchParams.delete('page');
    else url.searchParams.set('page', String(activePage));

    window.history.pushState({}, '', url);
  };

  const renderPageButtons = (totalPages) => {
    pageNumbers.replaceChildren();

    for (let page = 1; page <= totalPages; page += 1) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pagination-page';
      button.textContent = String(page).padStart(2, '0');
      button.setAttribute('aria-label', `Page ${page}`);

      if (page === activePage) {
        button.classList.add('is-active');
        button.setAttribute('aria-current', 'page');
      }

      button.addEventListener('click', () => {
        activePage = page;
        updateUrl();
        render();
        list.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      pageNumbers.append(button);
    }
  };

  const render = () => {
    const filteredRows = rows.filter((row) => (
      activeCategory === 'All' || row.dataset.postCategory === activeCategory
    ));
    const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
    activePage = Math.min(activePage, totalPages);
    const pageStart = (activePage - 1) * pageSize;
    const visibleRows = filteredRows.slice(pageStart, pageStart + pageSize);

    rows.forEach((row) => { row.hidden = true; });
    filteredRows.forEach((row, index) => {
      row.querySelector('[data-row-number]').textContent = String(index + 1).padStart(2, '0');
    });
    visibleRows.forEach((row) => { row.hidden = false; });

    filters.forEach((button) => {
      const isActive = button.dataset.category === activeCategory;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    listLabel.textContent = activeCategory === 'All' ? 'ALL NOTES' : `${activeCategory.toUpperCase()} NOTES`;
    entryCount.textContent = `${filteredRows.length} ${filteredRows.length === 1 ? 'ENTRY' : 'ENTRIES'}`;
    emptyState.hidden = filteredRows.length !== 0;
    pagination.hidden = totalPages <= 1 || filteredRows.length === 0;

    if (!pagination.hidden) {
      previousButton.disabled = activePage === 1;
      nextButton.disabled = activePage === totalPages;
      pageStatus.textContent = `PAGE ${activePage} / ${totalPages}`;
      renderPageButtons(totalPages);
    }
  };

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category;
      activePage = 1;
      updateUrl();
      render();
    });
  });

  previousButton?.addEventListener('click', () => {
    if (activePage <= 1) return;
    activePage -= 1;
    updateUrl();
    render();
    list.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  nextButton?.addEventListener('click', () => {
    activePage += 1;
    updateUrl();
    render();
    list.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  window.addEventListener('popstate', () => {
    readUrlState();
    render();
  });

  readUrlState();
  render();
})();
