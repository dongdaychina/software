(() => {
  const config = window.SOFTWARE_CONFIG || {};
  const owner = config.owner || "dongdaychina";
  const apps = config.repositories || [];
  const grid = document.getElementById("appGrid");
  const status = document.getElementById("status");
  const search = document.getElementById("searchInput");
  const filters = document.getElementById("filters");
  let records = [];
  let activeFilter = "all";

  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("githubLink").href = `https://github.com/${owner}`;
  document.getElementById("releasesLink").href = `https://github.com/${owner}?tab=repositories`;

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const formatDate = value => {
    if (!value) return "Ngày phát hành chưa rõ";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("vi-VN");
  };
  const platformName = category => ({windows:"Windows",android:"Android",tools:"Tiện ích"})[category] || "Phần mềm";

  async function loadApp(app) {
    const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(app.repo)}/releases?per_page=${Math.min(config.maxReleasesPerApp || 10, 100)}`;
    const response = await fetch(url, {headers: {"Accept":"application/vnd.github+json"}});
    if (!response.ok) {
      let message = response.status === 404 ? "Không tìm thấy repository hoặc repository chưa có Release công khai." :
        response.status === 403 ? "GitHub tạm giới hạn số lượt truy cập. Vui lòng thử lại sau." : `GitHub API trả về lỗi ${response.status}.`;
      throw new Error(message);
    }
    const releases = await response.json();
    const release = releases.find(r => !r.draft && (config.showPrereleases || !r.prerelease));
    if (!release) return {...app, release:null, download:null};
    const assets = release.assets || [];
    const preferred = assets.find(a => /\.(exe|msi|apk|zip|dmg|deb|rpm)$/i.test(a.name)) || assets[0];
    return {...app, release, download:preferred || null};
  }

  function render() {
    const query = search.value.trim().toLocaleLowerCase("vi");
    const visible = records.filter(item => {
      const matchesFilter = activeFilter === "all" || item.category === activeFilter;
      const matchesSearch = `${item.name} ${item.description} ${item.release?.tag_name || ""}`.toLocaleLowerCase("vi").includes(query);
      return matchesFilter && matchesSearch;
    });
    grid.innerHTML = "";
    if (!visible.length) {
      grid.innerHTML = `<div class="empty">Không tìm thấy phần mềm phù hợp.</div>`;
      return;
    }
    visible.forEach(item => {
      const release = item.release;
      const version = release?.tag_name || "Chưa có bản phát hành";
      const date = release ? formatDate(release.published_at || release.created_at) : "";
      const button = item.download
        ? `<a class="download-btn" href="${esc(item.download.browser_download_url)}" target="_blank" rel="noopener">↓ Tải xuống</a>`
        : `<a class="download-btn disabled" href="https://github.com/${esc(owner)}/${esc(item.repo)}/releases" target="_blank" rel="noopener">Xem Releases</a>`;
      const card = document.createElement("article");
      card.className = "app-card";
      card.innerHTML = `
        <div class="app-top"><div class="app-icon">${esc(item.icon || "D")}</div>
          <div><h3>${esc(item.name)}</h3><div class="platform">${esc(platformName(item.category))} · GitHub Releases</div></div></div>
        <span class="version">${esc(version)}</span>
        <p class="app-desc">${esc(item.description || "Phần mềm do Dongdaychina phát hành.")}</p>
        <div class="card-bottom"><span class="release-date">${esc(date || "Chưa có phiên bản")}</span>${button}</div>`;
      grid.appendChild(card);
    });
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    filters.querySelectorAll(".filter").forEach(el => el.classList.toggle("active", el === button));
    render();
  });
  search.addEventListener("input", render);

  async function init() {
    if (!apps.length) {
      status.textContent = "Chưa cấu hình phần mềm. Hãy chỉnh sửa file config.js.";
      return;
    }
    const results = await Promise.allSettled(apps.map(loadApp));
    records = results.map((result, index) => result.status === "fulfilled"
      ? result.value
      : ({...apps[index], release:null, download:null, error:result.reason?.message || "Không thể tải dữ liệu"}));
    status.classList.add("hidden");
    render();
    const errors = records.filter(r => r.error);
    if (errors.length) {
      const note = document.getElementById("githubNote");
      note.textContent = `Một số mục chưa tải được dữ liệu: ${errors.map(e => `${e.name}: ${e.error}`).join(" · ")}`;
    }
  }
  init().catch(error => { status.textContent = `Không thể tải danh sách: ${error.message}`; });
})();