(function () {
  const STORAGE_KEY = "at-tracker-state";

  // 1. Initialize State
  const state = {
    userStatuses: JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"),
    filters: {
      season: "all",
      guide: "all",
      user: "all",
    },
  };

  // 2. DOM Elements
  const tbody = document.getElementById("episode-list");
  const statsEl = document.getElementById("progress-stats");
  const filterSeason = document.getElementById("filter-season");
  const filterGuide = document.getElementById("filter-guide");
  const filterUser = document.getElementById("filter-user");

  // 3. Populate Season Dropdown dynamically
  const seasons = [...new Set(EPISODES.map((e) => e.season))].sort(
    (a, b) => a - b,
  );
  seasons.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = `Season ${s}`;
    filterSeason.appendChild(opt);
  });

  // 4. Core Render Function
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

    // Build HTML string (fast for this scale)
    const html = filtered
      .map((ep) => {
        const uStatus = state.userStatuses[ep.id];
        let rowClass = "";
        if (uStatus === "watched") rowClass = "watched";
        if (uStatus === "skipped") rowClass = "skipped";

        return `<tr class="${rowClass}" data-id="${ep.id}">
        <td>
          <button class="action-btn ${uStatus === "watched" ? "active-watched" : ""}" data-action="watched" title="Mark Watched">W</button>
          <button class="action-btn ${uStatus === "skipped" ? "active-skipped" : ""}" data-action="skipped" title="Mark Skipped">S</button>
        </td>
        <td class="col-id">${ep.id}</td>
        <td title="${ep.reason.replace(/"/g, "&quot;")}">${ep.title}</td>
        <td class="col-status">${ep.status}</td>
      </tr>`;
      })
      .join("");

    tbody.innerHTML = html;

    // Update Stats
    const totalWatched = Object.values(state.userStatuses).filter(
      (s) => s === "watched",
    ).length;
    const totalSkipped = Object.values(state.userStatuses).filter(
      (s) => s === "skipped",
    ).length;
    statsEl.textContent = `${totalWatched} Watched · ${totalSkipped} Skipped · ${EPISODES.length - totalWatched - totalSkipped} Remaining`;
  }

  // 5. Persist State
  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.userStatuses));
  }

  // 6. Event Listeners
  // Filters
  filterSeason.addEventListener("change", (e) => {
    state.filters.season = e.target.value;
    render();
  });
  filterGuide.addEventListener("change", (e) => {
    state.filters.guide = e.target.value;
    render();
  });
  filterUser.addEventListener("change", (e) => {
    state.filters.user = e.target.value;
    render();
  });

  // Table Click Delegation
  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const row = btn.closest("tr");
    const id = row.dataset.id;
    const action = btn.dataset.action;

    // Toggle logic: clicking active state clears it
    if (state.userStatuses[id] === action) {
      delete state.userStatuses[id];
    } else {
      state.userStatuses[id] = action;
    }

    saveState();
    render();
  });

  // Export
  document.getElementById("btn-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.userStatuses, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "at-tracker-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  // Import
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
        const imported = JSON.parse(evt.target.result);
        if (typeof imported === "object") {
          state.userStatuses = imported;
          saveState();
          render();
        }
      } catch (err) {
        alert("Invalid JSON file.");
      }
    };
    reader.readAsText(file);
    fileInput.value = ""; // reset
  });

  // Initial Render
  render();
})();
