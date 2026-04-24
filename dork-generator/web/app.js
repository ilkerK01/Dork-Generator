var currentTab = "ready";
var selectedReadyDork = "";

function switchTab(tab) {
    currentTab = tab;

    document.querySelectorAll(".modern-tab").forEach(function(t) {
        t.classList.remove("active");
    });

    document.querySelectorAll(".tab-content").forEach(function(c) {
        c.classList.remove("active");
    });

    if (tab === "ready") {
        document.querySelector('[data-tab="ready"]').classList.add("active");
        document.getElementById("content-ready").classList.add("active");
    } else {
        document.querySelector('[data-tab="custom"]').classList.add("active");
        document.getElementById("content-custom").classList.add("active");
    }
}

function toggleAccordion(id) {
    var item = document.getElementById(id);
    if (!item) return;
    item.classList.toggle("active");
}

function selectDork(dorkTemplate) {
    selectedReadyDork = dorkTemplate;

    document.querySelectorAll("#content-ready .dork-badge").forEach(function(b) {
        b.classList.remove("selected");
    });

    event.target.closest(".dork-badge").classList.add("selected");

    showSnackbar("Dork şablonu seçildi: " + dorkTemplate, "success");
}

function addOp(operator) {
    var target = document.getElementById("target-main").value.trim();
    var textarea = document.getElementById("custom-ops");
    var toAdd = operator;

    var opsWithTarget = [
        'site:', 'filetype:', 'ext:', 'intitle:', 'allintitle:', 'inurl:', 'allinurl:',
        'intext:', 'allintext:', 'inanchor:', 'cache:', 'related:', 'link:', 'info:',
        'define:', 'stocks:', 'weather:', 'map:', 'movie:', 'source:'
    ];

    if (opsWithTarget.includes(operator) && target) {
        toAdd = operator + target;
    } else if ((operator === '""' || operator === '&quot;&quot;') && target) {
        toAdd = '"' + target + '"';
    }

    var current = textarea.value;
    if (current && !current.endsWith(" ")) {
        textarea.value = current + " " + toAdd;
    } else {
        textarea.value = current + toAdd;
    }
    textarea.focus();
}

function clearAll() {
    document.getElementById("target-main").value = "";
    document.getElementById("output-dork").value = "";
    document.getElementById("custom-ops").value = "";
    selectedReadyDork = "";
    document.querySelectorAll("#content-ready .dork-badge").forEach(function(b) {
        b.classList.remove("selected");
    });
    showSnackbar("Tüm alanlar temizlendi.", "success");
}

function generateDork() {
    var target = document.getElementById("target-main").value.trim();
    var output = document.getElementById("output-dork");
    var dork = "";

    if (currentTab === "ready") {
        if (!selectedReadyDork) {
            showSnackbar("Lütfen bir dork şablonu seçin!", "error");
            return;
        }
        if (target) {
            dork = "site:" + target + " " + selectedReadyDork;
        } else {
            dork = selectedReadyDork;
        }
    } else {
        var operators = document.getElementById("custom-ops").value.trim();
        if (!operators) {
            showSnackbar("Lütfen operatör seçin veya yazın!", "error");
            return;
        }
        
        if (target) {
            var ops = ['site', 'filetype', 'ext', 'intitle', 'allintitle', 'inurl', 'allinurl', 'intext', 'allintext', 'inanchor', 'cache', 'related', 'link', 'info', 'define', 'stocks', 'weather', 'map', 'movie', 'source'];
            var result = operators;
            ops.forEach(function(o) {
                var re = new RegExp(o + ':(?=\\s|$)', 'g');
                result = result.replace(re, o + ':' + target);
            });
            
            if (result.includes('""') || result.includes('&quot;&quot;')) {
                result = result.replace(/""/g, '"' + target + '"').replace(/&quot;&quot;/g, '"' + target + '"');
            }
            
            dork = result;
        } else {
            dork = operators;
        }
    }

    output.value = dork;
    output.scrollIntoView({ behavior: "smooth", block: "center" });

    if (localStorage.getItem("dork-autocopy") === "true") {
        copyText(dork);
        showSnackbar("Dork oluşturuldu ve kopyalandı!", "success");
    } else {
        showSnackbar("Dork oluşturuldu!", "success");
    }
}

function copyDork() {
    var output = document.getElementById("output-dork");
    if (!output.value) {
        showSnackbar("Kopyalanacak dork yok!", "error");
        return;
    }
    copyText(output.value);
    showSnackbar("Dork kopyalandı!", "success");
}

function saveToVault() {
    var output = document.getElementById("output-dork");
    if (!output.value) {
        showSnackbar("Kaydedilecek dork yok!", "error");
        return;
    }

    var dork = output.value.trim();
    var saved = localStorage.getItem("dork-vault");
    var dorks = saved ? JSON.parse(saved) : [];

    if (dorks.some(function(d) { return d.dork === dork; })) {
        showSnackbar("Bu dork zaten kaydedilmiş!", "error");
        return;
    }

    var categoryName = currentTab === "ready" ? "Hazır Dork" : "Özel Dork";

    dorks.push({
        category: categoryName,
        dork: dork
    });

    localStorage.setItem("dork-vault", JSON.stringify(dorks));
    showSnackbar("Dork başarıyla Vault'a kaydedildi!", "success");
    renderVault();
}

function addManualDork() {
    var input = document.getElementById("manual-dork-input");
    var dork = input.value.trim();
    
    if (!dork) {
        showSnackbar("Lütfen bir dork girin!", "error");
        return;
    }

    var saved = localStorage.getItem("dork-vault");
    var dorks = saved ? JSON.parse(saved) : [];

    if (dorks.some(function(d) { return d.dork === dork; })) {
        showSnackbar("Bu dork zaten kaydedilmiş!", "error");
        return;
    }

    dorks.push({
        category: "Manuel",
        dork: dork
    });

    localStorage.setItem("dork-vault", JSON.stringify(dorks));
    showSnackbar("Manuel dork başarıyla kaydedildi!", "success");
    input.value = "";
    renderVault();
}

function initApp() {
    loadSavedTheme();
    loadSettings();
    setupNavigation();
    setupEvents();
    renderVault();
}

function setupNavigation() {
    var navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(function(item) {
        item.addEventListener("click", function(e) {
            e.preventDefault();
            var page = item.getAttribute("data-page");
            navItems.forEach(function(n) { n.classList.remove("active"); });
            item.classList.add("active");
            document.querySelectorAll(".page-content").forEach(function(p) { p.style.display = "none"; });
            var target = document.getElementById("page-" + page);
            if (target) target.style.display = "block";

            if (page === "vault") {
                renderVault();
            }
        });
    });
}

function setupEvents() {
    var generateBtn = document.getElementById("btn-gen");
    if (generateBtn) {
        generateBtn.addEventListener("click", generateDork);
    }

    var copyBtn = document.getElementById("btn-copy");
    if (copyBtn) {
        copyBtn.addEventListener("click", copyDork);
    }

    var saveVaultBtn = document.getElementById("btn-save-vault");
    if (saveVaultBtn) {
        saveVaultBtn.addEventListener("click", saveToVault);
    }

    var targetInput = document.getElementById("target-main");
    if (targetInput) {
        targetInput.addEventListener("keydown", function(e) {
            if (e.key === "Enter") generateDork();
        });
    }
    
    var manualInput = document.getElementById("manual-dork-input");
    if (manualInput) {
        manualInput.addEventListener("keydown", function(e) {
            if (e.key === "Enter") addManualDork();
        });
    }
}

function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
    } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
    }
}

function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

function showSnackbar(msg, type) {
    var el = document.getElementById("snackbar");
    el.textContent = msg;
    el.className = "snackbar " + (type || "");
    void el.offsetWidth;
    el.classList.add("show");
    setTimeout(function() { el.classList.remove("show"); }, 3000);
}

function loadSavedTheme() {
    var saved = localStorage.getItem("dork-theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved);
}

function loadSettings() {
    var autoCopy = localStorage.getItem("dork-autocopy") === "true";
    var checkbox = document.getElementById("setting-autocopy");
    if (checkbox) {
        checkbox.checked = autoCopy;
        checkbox.addEventListener("change", function(e) {
            localStorage.setItem("dork-autocopy", e.target.checked);
            showSnackbar(e.target.checked ? "Otomatik kopyalama açık." : "Otomatik kopyalama kapalı.", "success");
        });
    }

    var themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        themeToggle.querySelectorAll(".toggle-option").forEach(function(opt) {
            var saved = localStorage.getItem("dork-theme") || "dark";
            opt.classList.toggle("active", opt.getAttribute("data-theme") === saved);
            
            opt.addEventListener("click", function() {
                var theme = opt.getAttribute("data-theme");
                document.documentElement.setAttribute("data-theme", theme);
                localStorage.setItem("dork-theme", theme);
                
                themeToggle.querySelectorAll(".toggle-option").forEach(function(o) { 
                    o.classList.remove("active"); 
                });
                opt.classList.add("active");
                
                showSnackbar(theme === "dark" ? "Karanlık tema aktif." : "Aydınlık tema aktif.", "success");
            });
        });
    }
}

function clearVault() {
    localStorage.removeItem("dork-vault");
    renderVault();
    showSnackbar("Kasa tamamen temizlendi!", "success");
}

function renderVault() {
    var vaultList = document.getElementById("vault-list");
    if (!vaultList) return;

    var saved = localStorage.getItem("dork-vault");
    if (!saved) {
        vaultList.innerHTML = '<div class="empty-results"><p>Henüz kaydedilmiş dork yok.</p></div>';
        return;
    }

    var dorks = JSON.parse(saved);
    if (dorks.length === 0) {
        vaultList.innerHTML = '<div class="empty-results"><p>Henüz kaydedilmiş dork yok.</p></div>';
        return;
    }

    vaultList.innerHTML = dorks.map(function(d, i) {
        return '<div class="vault-item">' +
            '<div class="vault-item-left">' +
            '<span class="vault-item-badge">' + escapeHtml(d.category || "Custom") + '</span>' +
            '<div class="vault-item-dork">' + escapeHtml(d.dork) + '</div>' +
            '</div>' +
            '<div class="vault-actions">' +
            '<button class="btn-copy-sm" onclick="copyText(\'' + escapeHtml(d.dork).replace(/'/g, "\\'") + '\'); showSnackbar(\'Kopyalandı!\', \'success\');">' +
            '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
            '</button>' +
            '<button class="btn-trash" onclick="removeFromVault(' + i + ')">' +
            '<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>' +
            '</button>' +
            '</div>' +
            '</div>';
    }).join('');
}

function removeFromVault(index) {
    var saved = localStorage.getItem("dork-vault");
    if (!saved) return;

    var dorks = JSON.parse(saved);
    dorks.splice(index, 1);
    localStorage.setItem("dork-vault", JSON.stringify(dorks));
    renderVault();
    showSnackbar("Dork silindi!", "success");
}

document.addEventListener("DOMContentLoaded", initApp);
function selectEliteDork(dork) {
    var output = document.getElementById('output-dork');
    output.value = dork;
    
    document.querySelectorAll('.dork-badge').forEach(b => b.classList.remove('selected'));
    document.querySelectorAll('.elite-dork-item').forEach(i => i.style.borderColor = 'rgba(var(--accent-blue-rgb), 0.1)');
    
    event.currentTarget.style.borderColor = 'var(--accent-blue)';
    
    output.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showSnackbar('Elit dork se�ildi ve olu�turuldu!', 'success');
}

