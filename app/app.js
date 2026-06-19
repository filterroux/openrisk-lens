const stateLabels = {
  covered: "covered",
  partial: "partial",
  none: "not covered",
  unknown: "unknown",
};

let protocols = [];
let feeds = [];
let coverage = [];

const $ = (id) => document.getElementById(id);

async function loadData() {
  [protocols, feeds, coverage] = await Promise.all([
    fetch("./data/protocols.json").then((r) => r.json()),
    fetch("./data/feeds.json").then((r) => r.json()),
    fetch("./data/coverage.json").then((r) => r.json()),
  ]);
}

function coverageFor(protocolId, feedId) {
  return coverage.find((item) => item.protocol_id === protocolId && item.feed_id === feedId) || {
    state: "unknown",
    verbatim: "No data assessed yet.",
    provenance: "not assessed",
  };
}

function categories() {
  return [...new Set(protocols.map((protocol) => protocol.category))].sort();
}

function renderFilters() {
  $("categoryFilter").innerHTML = `<option value="">All categories</option>` + categories()
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
}

function filteredProtocols() {
  const query = $("searchInput").value.trim().toLowerCase();
  const category = $("categoryFilter").value;
  return protocols.filter((protocol) => {
    const matchesQuery = !query || `${protocol.name} ${protocol.category}`.toLowerCase().includes(query);
    const matchesCategory = !category || protocol.category === category;
    return matchesQuery && matchesCategory;
  });
}

function renderMatrix() {
  const header = `
    <thead>
      <tr>
        <th>Protocol</th>
        <th>Category</th>
        <th>TVL / Volume</th>
        ${feeds.map((feed) => `<th>${feed.name}</th>`).join("")}
      </tr>
    </thead>
  `;
  const rows = filteredProtocols().map((protocol) => `
    <tr class="protocol-row" data-protocol="${protocol.id}">
      <td><span class="protocol-name">${protocol.name}</span><br><span class="subtle">${protocol.scope}</span></td>
      <td>${protocol.category}</td>
      <td>${protocol.metric}</td>
      ${feeds.map((feed) => {
        const item = coverageFor(protocol.id, feed.id);
        return `<td><span class="state ${item.state}" title="${item.provenance}">${stateLabels[item.state]}</span></td>`;
      }).join("")}
    </tr>
  `).join("");
  $("matrixTable").innerHTML = `${header}<tbody>${rows}</tbody>`;
  document.querySelectorAll(".protocol-row").forEach((row) => {
    row.addEventListener("click", () => renderProtocolDetail(row.dataset.protocol));
  });
}

function renderProtocolDetail(protocolId) {
  const protocol = protocols.find((item) => item.id === protocolId) || protocols[0];
  if (!protocol) return;
  $("selectedHint").textContent = `${protocol.name} · ${protocol.category}`;
  const feedCards = feeds.map((feed) => {
    const item = coverageFor(protocol.id, feed.id);
    return `
      <div class="feed-card">
        <h3>${feed.name} <span class="state ${item.state}">${stateLabels[item.state]}</span></h3>
        <p>${item.verbatim}</p>
        <p class="subtle">Provenance: ${item.provenance}</p>
      </div>
    `;
  }).join("");
  $("protocolDetail").innerHTML = `
    <div class="detail-grid">
      <div class="field"><label>Protocol</label><strong>${protocol.name}</strong></div>
      <div class="field"><label>Scope</label><strong>${protocol.scope}</strong></div>
      <div class="field"><label>Category</label><strong>${protocol.category}</strong></div>
      <div class="field"><label>Live metric target</label><strong>${protocol.metric}</strong></div>
      <div class="field"><label>Governance data target</label><strong>${protocol.governance}</strong></div>
      <div class="field"><label>Primary provenance</label><strong>${protocol.provenance}</strong></div>
    </div>
    <div class="feed-list">${feedCards}</div>
  `;
}

function renderFeeds() {
  $("feedRegistry").innerHTML = feeds.map((feed) => `
    <article class="feed-card">
      <h3>${feed.name}</h3>
      <p>${feed.focus}</p>
      <p class="subtle">${feed.type} · ${feed.access}</p>
    </article>
  `).join("");
}

function bindEvents() {
  $("searchInput").addEventListener("input", renderMatrix);
  $("categoryFilter").addEventListener("change", renderMatrix);
}

loadData().then(() => {
  renderFilters();
  renderMatrix();
  renderFeeds();
  renderProtocolDetail(protocols[0]?.id);
  bindEvents();
});

