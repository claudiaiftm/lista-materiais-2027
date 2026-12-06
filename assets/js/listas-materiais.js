    const catalog = [
      {
        id: "colegio-horizonte",
        name: "Colégio Horizonte",
        city: "Uberaba · MG",
        grades: [
          { id: "1-ano", name: "1º ano do Fundamental", items: [
            { id: "caderno-brochura", name: "Caderno brochura capa dura", detail: "96 folhas · 4 unidades", icon: "📒" },
            { id: "lapis-preto", name: "Lápis preto nº 2", detail: "12 unidades", icon: "✏️" },
            { id: "lapis-cor", name: "Lápis de cor", detail: "Caixa com 24 cores", icon: "🖍️" },
            { id: "borracha", name: "Borracha branca macia", detail: "2 unidades", icon: "🧽" },
            { id: "cola-branca", name: "Cola branca escolar", detail: "90 g · 2 unidades", icon: "🧴" },
            { id: "tesoura", name: "Tesoura escolar sem ponta", detail: "1 unidade", icon: "✂️" },
            { id: "massinha", name: "Massa de modelar", detail: "Caixa com 12 cores", icon: "🎨" },
            { id: "mochila", name: "Mochila escolar", detail: "Tamanho infantil", icon: "🎒" }
          ] },
          { id: "6-ano", name: "6º ano do Fundamental", items: [
            { id: "caderno-10", name: "Caderno universitário", detail: "10 matérias · 1 unidade", icon: "📓" },
            { id: "lapis-preto", name: "Lápis preto nº 2", detail: "4 unidades", icon: "✏️" },
            { id: "caneta-azul", name: "Caneta esferográfica azul", detail: "3 unidades", icon: "🖊️" },
            { id: "regua", name: "Régua transparente", detail: "30 cm · 1 unidade", icon: "📏" },
            { id: "compasso", name: "Compasso escolar", detail: "1 unidade", icon: "📐" },
            { id: "estojo", name: "Estojo escolar", detail: "1 unidade", icon: "🧰" }
          ] }
        ]
      },
      {
        id: "escola-caminhos",
        name: "Escola Caminhos",
        city: "Uberlândia · MG",
        grades: [
          { id: "infantil-5", name: "Infantil 5", items: [
            { id: "caderno-desenho", name: "Caderno de desenho", detail: "96 folhas · 1 unidade", icon: "📒" },
            { id: "giz-cera", name: "Giz de cera grosso", detail: "Caixa com 12 cores", icon: "🖍️" },
            { id: "guache", name: "Tinta guache", detail: "Caixa com 6 cores", icon: "🎨" },
            { id: "cola-colorida", name: "Cola colorida", detail: "Caixa com 6 cores", icon: "🧴" },
            { id: "massinha", name: "Massa de modelar", detail: "Caixa com 12 cores", icon: "🟠" },
            { id: "pincel", name: "Pincel escolar nº 10", detail: "1 unidade", icon: "🖌️" }
          ] },
          { id: "3-ano", name: "3º ano do Fundamental", items: [
            { id: "caderno-brochura", name: "Caderno brochura capa dura", detail: "96 folhas · 5 unidades", icon: "📒" },
            { id: "lapis-preto", name: "Lápis preto nº 2", detail: "6 unidades", icon: "✏️" },
            { id: "lapis-cor", name: "Lápis de cor", detail: "Caixa com 24 cores", icon: "🖍️" },
            { id: "caneta-hidrocor", name: "Canetinha hidrográfica", detail: "Estojo com 12 cores", icon: "🖊️" },
            { id: "cola-branca", name: "Cola branca escolar", detail: "90 g · 1 unidade", icon: "🧴" },
            { id: "apontador", name: "Apontador com depósito", detail: "1 unidade", icon: "🔺" }
          ] }
        ]
      },
      {
        id: "instituto-aprender",
        name: "Instituto Aprender",
        city: "Araxá · MG",
        grades: [
          { id: "2-ano", name: "2º ano do Fundamental", items: [
            { id: "caderno-brochura", name: "Caderno brochura capa dura", detail: "96 folhas · 4 unidades", icon: "📒" },
            { id: "lapis-preto", name: "Lápis preto nº 2", detail: "6 unidades", icon: "✏️" },
            { id: "lapis-cor", name: "Lápis de cor", detail: "Caixa com 12 cores", icon: "🖍️" },
            { id: "caneta-hidrocor", name: "Canetinha hidrográfica", detail: "Estojo com 12 cores", icon: "🖊️" },
            { id: "régua-20", name: "Régua escolar", detail: "20 cm · 1 unidade", icon: "📏" },
            { id: "tesoura", name: "Tesoura escolar sem ponta", detail: "1 unidade", icon: "✂️" }
          ] },
          { id: "9-ano", name: "9º ano do Fundamental", items: [
            { id: "caderno-10", name: "Caderno universitário", detail: "10 matérias · 1 unidade", icon: "📓" },
            { id: "caneta-azul", name: "Caneta esferográfica azul", detail: "4 unidades", icon: "🖊️" },
            { id: "caneta-vermelha", name: "Caneta esferográfica vermelha", detail: "2 unidades", icon: "🖊️" },
            { id: "lapis-preto", name: "Lápis preto nº 2", detail: "2 unidades", icon: "✏️" },
            { id: "regua", name: "Régua transparente", detail: "30 cm · 1 unidade", icon: "📏" },
            { id: "marca-texto", name: "Marca-texto", detail: "2 cores", icon: "🖍️" }
          ] }
        ]
      }
    ];

    const storageKey = "listai-amazon-links-v1";
    const schoolSelect = document.querySelector("#school-select");
    const gradeSelect = document.querySelector("#grade-select");
    const searchInput = document.querySelector("#search-input");
    const itemsList = document.querySelector("#items-list");
    const modal = document.querySelector("#link-modal");
    const linkForm = document.querySelector("#link-form");
    const amazonUrlInput = document.querySelector("#amazon-url");
    let activeItemId = null;
    let links = readSavedLinks();
    let toastTimer;

    function readSavedLinks() {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
        return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
      } catch {
        return {};
      }
    }

    function getSelectionFromUrl() {
      const params = new URLSearchParams(location.search);
      return {
        schoolId: params.get("escola"),
        gradeId: params.get("turma")
      };
    }

    function selectedSchool() {
      return catalog.find(school => school.id === schoolSelect.value) || catalog[0];
    }

    function selectedGrade() {
      const school = selectedSchool();
      return school.grades.find(grade => grade.id === gradeSelect.value) || school.grades[0];
    }

    function populateSchools(preferredId) {
      schoolSelect.replaceChildren(...catalog.map(school => {
        const option = document.createElement("option");
        option.value = school.id;
        option.textContent = `${school.name} · ${school.city}`;
        return option;
      }));
      schoolSelect.value = catalog.some(school => school.id === preferredId) ? preferredId : catalog[0].id;
    }

    function populateGrades(preferredId) {
      const school = selectedSchool();
      gradeSelect.replaceChildren(...school.grades.map(grade => {
        const option = document.createElement("option");
        option.value = grade.id;
        option.textContent = grade.name;
        return option;
      }));
      gradeSelect.value = school.grades.some(grade => grade.id === preferredId) ? preferredId : school.grades[0].id;
    }

    function updateUrl() {
      const url = new URL(location.href);
      url.searchParams.set("escola", schoolSelect.value);
      url.searchParams.set("turma", gradeSelect.value);
      history.replaceState(null, "", url);
    }

    function saveLinks() {
      try {
        localStorage.setItem(storageKey, JSON.stringify(links));
        return true;
      } catch {
        showToast("Não foi possível salvar neste navegador.");
        return false;
      }
    }

    function itemLinkKey(schoolId, gradeId, itemId) {
      return `${schoolId}:${gradeId}:${itemId}`;
    }

    function isAmazonUrl(value) {
      try {
        const url = new URL(value);
        return url.protocol === "https:" &&
          ["amazon.com.br", "www.amazon.com.br", "amzn.to"].includes(url.hostname);
      } catch {
        return false;
      }
    }

    function render() {
      const school = selectedSchool();
      const grade = selectedGrade();
      const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
      const filtered = grade.items.filter(item =>
        `${item.name} ${item.detail}`.toLocaleLowerCase("pt-BR").includes(query)
      );
      document.querySelector("#current-list-title").textContent = `${school.name} · ${grade.name}`;
      document.querySelector("#item-count").textContent = `${filtered.length} ${filtered.length === 1 ? "item" : "itens"}`;
      itemsList.replaceChildren();

      if (!filtered.length) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        const heading = document.createElement("strong");
        heading.textContent = "Nenhum material encontrado.";
        const description = document.createElement("span");
        description.textContent = "Tente buscar por outro nome ou confira a turma selecionada.";
        empty.append(heading, description);
        itemsList.append(empty);
        return;
      }

      filtered.forEach(item => {
        const card = document.createElement("article");
        card.className = "item-card";
        const icon = document.createElement("span");
        icon.className = "item-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = item.icon;
        const info = document.createElement("div");
        info.className = "item-info";
        const name = document.createElement("h4");
        name.textContent = item.name;
        const detail = document.createElement("p");
        detail.textContent = item.detail;
        info.append(name, detail);

        const action = document.createElement("div");
        action.className = "item-action";
        const key = itemLinkKey(school.id, grade.id, item.id);
        const savedUrl = links[key];
        if (savedUrl && isAmazonUrl(savedUrl)) {
          const link = document.createElement("a");
          link.className = "button button-primary";
          link.href = savedUrl;
          link.target = "_blank";
          link.rel = "sponsored nofollow noopener";
          link.setAttribute("aria-label", `Comprar ${item.name} na Amazon, abre em nova aba`);
          link.textContent = "Ver na Amazon ↗";
          action.append(link);
          const editButton = document.createElement("button");
          editButton.className = "button";
          editButton.type = "button";
          editButton.textContent = "Editar";
          editButton.setAttribute("aria-label", `Editar link da Amazon para ${item.name}`);
          editButton.addEventListener("click", () => openLinkModal(item, key, savedUrl));
          action.append(editButton);
        } else {
          const button = document.createElement("button");
          button.className = "button";
          button.type = "button";
          button.textContent = "Adicionar link";
          button.setAttribute("aria-label", `Adicionar link da Amazon para ${item.name}`);
          button.addEventListener("click", () => openLinkModal(item, key, savedUrl));
          action.append(button);
        }
        card.append(icon, info, action);
        itemsList.append(card);
      });
    }

    function openLinkModal(item, key, existingUrl) {
      activeItemId = key;
      document.querySelector("#modal-item-name").textContent = `${item.name} · ${selectedSchool().name}`;
      document.querySelector("#modal-error").textContent = "";
      amazonUrlInput.value = existingUrl || "";
      modal.classList.add("open");
      amazonUrlInput.focus();
    }

    function closeLinkModal() {
      modal.classList.remove("open");
      activeItemId = null;
    }

    function showToast(message) {
      const toast = document.querySelector("#toast");
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    schoolSelect.addEventListener("change", () => {
      populateGrades();
      updateUrl();
      render();
    });
    gradeSelect.addEventListener("change", () => {
      updateUrl();
      render();
    });
    searchInput.addEventListener("input", render);

    linkForm.addEventListener("submit", event => {
      event.preventDefault();
      const value = amazonUrlInput.value.trim();
      if (!isAmazonUrl(value)) {
        document.querySelector("#modal-error").textContent = "Informe um link HTTPS válido da Amazon Brasil (amazon.com.br ou amzn.to).";
        return;
      }
      const previous = links[activeItemId];
      links[activeItemId] = value;
      if (!saveLinks()) {
        if (previous) links[activeItemId] = previous;
        else delete links[activeItemId];
        return;
      }
      closeLinkModal();
      render();
      showToast("Link associado salvo neste navegador.");
    });

    document.querySelector("#close-modal").addEventListener("click", closeLinkModal);
    document.querySelector("#cancel-modal").addEventListener("click", closeLinkModal);
    modal.addEventListener("click", event => {
      if (event.target === modal) closeLinkModal();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("open")) closeLinkModal();
    });

    document.querySelector("#share-button").addEventListener("click", async event => {
      updateUrl();
      const button = event.currentTarget;
      const originalLabel = button.innerHTML;
      try {
        await navigator.clipboard.writeText(location.href);
        button.textContent = "Link copiado ✓";
        showToast("Link da lista copiado para compartilhar.");
        setTimeout(() => { button.innerHTML = originalLabel; }, 1800);
      } catch {
        showToast("Copie o endereço da página para compartilhar esta turma.");
      }
    });

    const initialSelection = getSelectionFromUrl();
    populateSchools(initialSelection.schoolId);
    populateGrades(initialSelection.gradeId);
    updateUrl();
    render();
  