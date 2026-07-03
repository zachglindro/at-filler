(function () {
  const STORAGE_KEY = "at-tracker-state";

  // 1. SANITIZE DATA ONCE
  EPISODES.forEach((ep) => {
    ep.title = ep.title.replace(/"/g, "");
    ep.status = ep.status.replace(/"/g, "");
    ep.reason = ep.reason.replace(/"/g, "");
  });

  // 2. INITIALIZE STATE
  const defaultFilters = { season: [], guide: [], user: [] };
  const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");

  const parseFilterArray = (val) => {
    if (Array.isArray(val)) return val;
    if (val && val !== "all") return [val];
    return [];
  };

  const state = {
    userStatuses:
      savedState && savedState.userStatuses ? savedState.userStatuses : {},
    filters: {
      season: parseFilterArray(savedState?.filters?.season),
      guide: parseFilterArray(savedState?.filters?.guide),
      user: parseFilterArray(savedState?.filters?.user),
    },
    showReasons:
      savedState && typeof savedState.showReasons === "boolean"
        ? savedState.showReasons
        : false,
    currentFilteredIds: [],
  };

  // 3. DOM ELEMENTS
  const tbody = document.getElementById("episode-list");
  const statsEl = document.getElementById("progress-stats");
  const bulkContainer = document.getElementById("bulk-actions");
  const bulkCount = document.getElementById("bulk-count");
  const filtersNav = document.getElementById("filters");
  const seasonContainer = document.getElementById("season-filters");

  // Dynamically create Season pills
  const seasons = [...new Set(EPISODES.map((e) => e.season))].sort(
    (a, b) => a - b,
  );
  seasons.forEach((s) => {
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.dataset.filter = "season";
    btn.dataset.value = s;
    btn.textContent = `S${String(s).padStart(2, "0")}`;
    seasonContainer.appendChild(btn);
  });

  // Sync UI with loaded state
  function syncFilterUI() {
    filtersNav.querySelectorAll(".filter-btn").forEach((btn) => {
      const type = btn.dataset.filter;
      const val = btn.dataset.value;

      if (val === "all") {
        btn.classList.toggle("active", state.filters[type].length === 0);
      } else {
        const checkVal = type === "season" ? parseInt(val) : val;
        btn.classList.toggle("active", state.filters[type].includes(checkVal));
      }
    });
  }
  syncFilterUI();

  function syncReasonsUI() {
    const btn = document.getElementById("toggle-reasons");
    document.body.classList.toggle("hide-reasons", !state.showReasons);
    btn.textContent = state.showReasons ? "Hide Reasons" : "Show Reasons";
  }
  syncReasonsUI();

  // 4. CORE RENDER
  function render() {
    const filtered = EPISODES.filter((ep) => {
      const matchesSeason =
        state.filters.season.length === 0 ||
        state.filters.season.includes(ep.season);
      const matchesGuide =
        state.filters.guide.length === 0 ||
        state.filters.guide.includes(ep.status);
      const uStatus = state.userStatuses[ep.id] || "unwatched";
      const matchesUser =
        state.filters.user.length === 0 || state.filters.user.includes(uStatus);
      return matchesSeason && matchesGuide && matchesUser;
    });

    state.currentFilteredIds = filtered.map((ep) => ep.id);

    const isFiltered =
      state.filters.season.length > 0 ||
      state.filters.guide.length > 0 ||
      state.filters.user.length > 0;
    bulkContainer.classList.toggle("active", isFiltered);
    if (isFiltered)
      bulkCount.textContent = `Acting on ${filtered.length} episodes`;

    const html = filtered
      .map((ep) => {
        const uStatus = state.userStatuses[ep.id];
        let rowClass = `status-${ep.status.toLowerCase()}`;
        if (uStatus === "watched") rowClass += " watched";
        if (uStatus === "skipped") rowClass += " skipped";

        // Main Episode Row
        const mainRow = `<tr class="${rowClass}" data-id="${ep.id}">
        <td class="col-action">
          <button class="action-btn ${uStatus === "watched" ? "active-watched" : ""}" data-action="watched" title="Mark Watched">W</button>
          <button class="action-btn ${uStatus === "skipped" ? "active-skipped" : ""}" data-action="skipped" title="Mark Skipped">S</button>
        </td>
        <td class="col-id">${ep.id}</td>
        <td>${ep.title}${uStatus === "watched" ? " ✓" : ""}</td>
        <td class="col-status">${ep.status}</td>
      </tr>`;

        // Reason Detail Row
        const reasonRow = `<tr class="reason-row ${rowClass}"><td colspan="4">${ep.reason}</td></tr>`;

        return mainRow + reasonRow;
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

  function saveState() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        userStatuses: state.userStatuses,
        filters: state.filters,
      }),
    );
  }

  // 5. EVENT LISTENERS
  document.getElementById("toggle-reasons").addEventListener("click", () => {
    state.showReasons = !state.showReasons;
    syncReasonsUI();
    saveState();
  });

  filtersNav.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    const type = btn.dataset.filter;
    const val = btn.dataset.value;

    if (val === "all") {
      state.filters[type] = [];
    } else {
      const checkVal = type === "season" ? parseInt(val) : val;
      const index = state.filters[type].indexOf(checkVal);
      if (index > -1) state.filters[type].splice(index, 1);
      else state.filters[type].push(checkVal);
    }
    syncFilterUI();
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

  document.getElementById("btn-export").addEventListener("click", () => {
    let csv = "ID,Title,Guide Status,Reason,User Status\n";
    EPISODES.forEach((ep) => {
      csv += `${ep.id},"${ep.title}","${ep.status}","${ep.reason}","${state.userStatuses[ep.id] || ""}"\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "at-tracker-backup.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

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
