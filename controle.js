(function () {
    const grid = document.getElementById("grid");

    const ICONS = {
        tiktok: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.76 3c.45 2.09 1.78 3.7 3.78 4.46a6.78 6.78 0 0 0 1.98.32v2.47c-1.29-.03-2.5-.33-3.6-.9v5.5c0 3.28-2.66 5.93-5.94 5.93A5.93 5.93 0 0 1 3 14.85c0-3.28 2.65-5.94 5.93-5.94c.39 0 .77.04 1.14.12v2.7a3.2 3.2 0 0 0-1.14-.21a3.22 3.22 0 0 0-3.22 3.22a3.22 3.22 0 0 0 3.22 3.22a3.22 3.22 0 0 0 3.22-3.22V3h1.61Z"/></svg>`,
        instagram: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm11 2a1 1 0 1 1 0 2a1 1 0 0 1 0-2M12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10m0 2.2A2.8 2.8 0 1 0 12 14.8A2.8 2.8 0 0 0 12 9.2"/></svg>`,
        facebook: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13 3h4a1 1 0 0 1 1 1v3h-3a1 1 0 0 0-1 1v3h4l-1 4h-3v8h-4v-8H7v-4h3V8a5 5 0 0 1 5-5"/></svg>`,
        drive: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m10.06 2l3.32 5.75H8.08L4.76 2zM5.2 3l3.04 5.25L3 17H0zm13.6 0l5.2 9l-5.2 9H7L1.8 12L7 3zM9.7 9h7.76l3.04 5.25l-3.04 5.25H9.7L6.66 14.25z"/></svg>`,
        link: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10.59 13.41a1 1 0 0 0 1.41 1.41l4.24-4.24a3 3 0 1 0-4.24-4.24l-1.06 1.06a1 1 0 0 0 1.41 1.41l1.06-1.06a1 1 0 1 1 1.41 1.41zm2.82-2.82a1 1 0 0 0-1.41-1.41L7.76 12.7a3 3 0 1 0 4.24 4.24l1.06-1.06a1 1 0 1 0-1.41-1.41l-1.06 1.06a1 1 0 1 1-1.41-1.41z"/></svg>`
    };

    function createIconLink({ href, label, kind, primary = false }) {
        if (!href) return null;
        const a = document.createElement("a");
        a.href = href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = primary ? "icon-btn primary" : "icon-btn";
        a.setAttribute("aria-label", label);
        a.innerHTML = ICONS[kind] + `<span class="visually-hidden">${label}</span>`;
        return a;
    }

    function initials(name) {
        if (!name) return "?";
        const parts = name.trim().split(/\s+/).slice(0, 2);
        return parts.map(p => p[0]?.toUpperCase() || "").join("");
    }

    function renderClient(client) {
        const card = document.createElement("article");
        card.className = "card";
        card.setAttribute("data-id", client.id);

        // Media
        const media = document.createElement("div");
        media.className = "card-media";
        if (client.photo) {
            const img = document.createElement("img");
            img.src = client.photo;
            img.alt = client.name;
            img.className = "avatar";
            media.appendChild(img);
        } else {
            const div = document.createElement("div");
            div.className = "initials";
            div.textContent = initials(client.name);
            media.appendChild(div);
        }

        // Body
        const body = document.createElement("div");
        body.className = "card-body";
        body.innerHTML = `
      <h3 class="card-title">${client.name}</h3>
      <p class="card-sub">Client profile</p>
    `;

        // Link bar
        const linkbar = document.createElement("div");
        linkbar.className = "linkbar";

        const socials = document.createElement("div");
        socials.className = "group";
        const s = client.social || {};
        const socialList = [
            { key: "tiktok", label: `Open ${client.name} on TikTok` },
            { key: "instagram", label: `Open ${client.name} on Instagram` },
            { key: "facebook", label: `Open ${client.name} on Facebook` }
        ];
        socialList.forEach(({ key, label }) => {
            if (s[key]) {
                const btn = createIconLink({ href: s[key], label, kind: key });
                if (btn) socials.appendChild(btn);
            }
        });

        const actions = document.createElement("div");
        actions.className = "group";
        const driveHref = client.drive || window.globalRedixGoogleDriveFolder;
        const driveBtn = createIconLink({
            href: driveHref,
            label: `Open ${client.name} Google Drive folder`,
            kind: "drive",
            primary: true
        });
        if (driveBtn) actions.appendChild(driveBtn);

        if (client.resources) {
            const resBtn = createIconLink({
                href: client.resources,
                label: `Open ${client.name} resources`,
                kind: "link"
            });
            if (resBtn) actions.appendChild(resBtn);
        }

        linkbar.appendChild(socials);
        linkbar.appendChild(actions);

        card.appendChild(media);
        card.appendChild(body);
        card.appendChild(linkbar);

        return card;
    }

    function init() {
        const data = Array.isArray(window.CLIENTS) ? window.CLIENTS : [];
        data.forEach(c => grid.appendChild(renderClient(c)));
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
