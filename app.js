(function () {
  const STORAGE_KEY = "at-tracker-state";

  // 1. SANITIZE DATA
  EPISODES.forEach((ep) => {
    ep.title = ep.title.replace(/"/g, "");
    ep.status = ep.status.replace(/"/g, "");
    ep.reason = ep.reason.replace(/"/g, "");
  });

  // 2. INITIALIZE STATE (Including Filters)
  const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");

  // Helper to clean old broken states from LocalStorage
  const cleanFilters = (filters) => {
    if (!filters) return { season: "all", guide: "all", user: "all" };
    return {
      season: String(filters.season || "all").replace(/"/g, ""),
      guide: String(filters.guide || "all").replace(/"/g, ""),
      user: String(filters.user || "all").replace(/"/g, ""),
    };
  };

  const state = {
    userStatuses:
      savedState && savedState.userStatuses ? savedState.userStatuses : {},
    filters: cleanFilters(savedState ? savedState.filters : null),
    currentFilteredIds: [],
  };

  // 3. DOM ELEMENTS
  const tbody = document.getElementById("episode-list");
  const statsEl = document.getElementById("progress-stats");
  const bulkContainer = document.getElementById("bulk-actions");
  const bulkCount = document.getElementById("bulk-count");

  const filterSeason = document.getElementById("filter-season");
  const filterGuide = document.getElementById("filter-guide");
  const filterUser = document.getElementById("filter-user");

  // Populate Seasons
  const seasons = [...new Set(EPISODES.map((e) => e.season))].sort(
    (a, b) => a - b,
  );
  seasons.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = `Season ${s}`;
    filterSeason.appendChild(opt);
  });

  // Pre-select saved filters
  filterSeason.value = state.filters.season;
  filterGuide.value = state.filters.guide;
  filterUser.value = state.filters.user;

  // 4. CORE RENDER
  function render() {
    const filtered = EPISODES.filter((ep) => {
      if (
        state.filters.season !== "all" &&
        ep.season !== parseInt(state.filters.season)
      )
        return false;
      if (state.filters.guide !== "all" && ep.status !== state.filters.guide)
        return false;

      const uStatus = state.userStatuses[ep.id];
      if (state.filters.user === "watched" && uStatus !== "watched")
        return false;
      if (state.filters.user === "skipped" && uStatus !== "skipped")
        return false;
      if (state.filters.user === "unwatched" && uStatus !== undefined)
        return false;

      return true;
    });

    state.currentFilteredIds = filtered.map((ep) => ep.id);

    // Toggle bulk bar
    const isFiltered =
      state.filters.season !== "all" ||
      state.filters.guide !== "all" ||
      state.filters.user !== "all";
    bulkContainer.classList.toggle("active", isFiltered);
    if (isFiltered)
      bulkCount.textContent = `Acting on ${filtered.length} episodes`;

    const html = filtered
      .map((ep) => {
        const uStatus = state.userStatuses[ep.id];
        let rowClass = `status-${ep.status.toLowerCase()}`;
        if (uStatus === "watched") rowClass += " watched";
        if (uStatus === "skipped") rowClass += " skipped";

        return `<tr class="${rowClass}" data-id="${ep.id}">
        <td class="col-action">
          <button class="action-btn ${uStatus === "watched" ? "active-watched" : ""}" data-action="watched" title="Mark Watched">W</button>
          <button class="action-btn ${uStatus === "skipped" ? "active-skipped" : ""}" data-action="skipped" title="Mark Skipped">S</button>
        </td>
        <td class="col-id">${ep.id}</td>
        <td title="${ep.reason}">${ep.title}</td>
        <td class="col-status">${ep.status}</td>
      </tr>`;
      })
      .join("");

    tbody.innerHTML = html;

    const totalWatched = Object.values(state.userStatuses).filter(
      (s) => s === "watched",
    ).length;
    const totalSkipped = Object.values(state.userStatuses).filter(
      (s) => s === "skipped",
    ).length;
    statsEl.textContent = `${totalWatched} Watched · ${totalSkipped} Skipped · ${EPISODES.length - totalWatched - totalSkipped} Remaining`;
  }

  // 5. PERSIST STATE
  function saveState() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        userStatuses: state.userStatuses,
        filters: state.filters,
      }),
    );
  }

  // 6. EVENT LISTENERS
  filterSeason.addEventListener("change", (e) => {
    state.filters.season = e.target.value;
    saveState();
    render();
  });
  filterGuide.addEventListener("change", (e) => {
    state.filters.guide = e.target.value;
    saveState();
    render();
  });
  filterUser.addEventListener("change", (e) => {
    state.filters.user = e.target.value;
    saveState();
    render();
  });

  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.closest("tr").dataset.id;
    const action = btn.dataset.action;

    state.userStatuses[id] =
      state.userStatuses[id] === action ? undefined : action;
    if (state.userStatuses[id] === undefined) delete state.userStatuses[id];

    saveState();
    render();
  });

  bulkContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bulk]");
    if (!btn) return;
    const action = btn.dataset.bulk;

    state.currentFilteredIds.forEach((id) => {
      if (action === "clear") delete state.userStatuses[id];
      else state.userStatuses[id] = action;
    });

    saveState();
    render();
  });

  // 7. CSV EXPORT
  document.getElementById("btn-export").addEventListener("click", () => {
    let csv = "ID,Title,Guide Status,Reason,User Status\n";
    EPISODES.forEach((ep) => {
      const uStatus = state.userStatuses[ep.id] || "";
      csv += `${ep.id},"${ep.title}","${ep.status}","${ep.reason}","${uStatus}"\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "at-tracker-backup.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  // 8. CSV IMPORT
  const fileInput = document.getElementById("file-import");
  document
    .getElementById("btn-import")
    .addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const lines = evt.target.result.split("\n");
        if (lines.length < 2 || !lines[0].includes("ID"))
          throw new Error("Invalid");
        lines.slice(1).forEach((line) => {
          if (!line.trim()) return;
          const parts = line.split(",");
          const id = parts[0].trim().replace(/"/g, "");
          const uStatus = parts[4] ? parts[4].trim().replace(/"/g, "") : "";
          if (
            id.match(/S\d{2}E\d{2}/) &&
            (uStatus === "watched" || uStatus === "skipped")
          ) {
            state.userStatuses[id] = uStatus;
          }
        });
        saveState();
        render();
      } catch (err) {
        alert("Failed to parse CSV.");
      }
    };
    reader.readAsText(file);
    fileInput.value = "";
  });

  render();
})();
