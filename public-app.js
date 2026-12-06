// ==========================================
// 1. MENU MOBILE (HAMBURGER) RESPONSIVO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", !isExpanded);
            navMenu.classList.toggle("active");
        });

        // Fecha o menu automaticamente ao clicar em qualquer link interno
        navMenu.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });
    }
});

// ==========================================
// 2. LIGHTBOX INTERATIVO PARA AS IMAGENS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("modal-img");
    const closeBtn = document.querySelector(".modal-close");
    const zoomableImages = document.querySelectorAll(".office-img");

    if (!modal) return;

    zoomableImages.forEach(img => {
        img.addEventListener("click", () => {
            modal.removeAttribute("hidden");
            modalImg.src = img.src;
            modalImg.alt = img.alt;
        });
    });

    const closeModal = () => {
        modal.setAttribute("hidden", "true");
    };

    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target === modalImg) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.hasAttribute("hidden") === false) {
            closeModal();
        }
    });
});

// ==========================================
// 3. SISTEMA DE TOASTS (NOTIFICAÇÕES VISUAIS)
// ==========================================
const showToast = (message, type = "success") => {
    const toastContainer = document.getElementById("toast-container");
    if (!toastContainer) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        background-color: #111827;
        color: #F9FAFB;
        padding: 1rem 1.25rem;
        border-radius: 8px;
        border-left: 4px solid #00C2FF;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        font-family: var(--font-heading, sans-serif);
        font-size: 0.9rem;
        transition: opacity 0.35s ease;
        z-index: 99999;
    `;
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 350);
    }, 4000);
};

// ==========================================
// 4. CONTROLE DO MODAL DE AGENDAMENTO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const appointmentModal = document.getElementById("section-agendamento");
    if (!appointmentModal) return;

    const closeBtn = appointmentModal.querySelector(".close-appointment-modal");
    const appointmentForm = document.getElementById("appointment-form");
    const triggerLinks = document.querySelectorAll('a[href*="#section-agendamento"]');

    const openModal = (e) => {
        if (e) e.preventDefault();
        appointmentModal.classList.add("is-visible");
        appointmentModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden"; // Trava o scroll da página de fundo
    };

    const closeModal = () => {
        appointmentModal.classList.remove("is-visible");
        appointmentModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = ""; // Libera o scroll da página

        // Limpa o hash da URL sem recarregar
        if (window.location.hash.includes("section-agendamento")) {
            history.replaceState(null, null, window.location.pathname);
        }
    };

    triggerLinks.forEach(link => {
        link.addEventListener("click", openModal);
    });

    // Abre automaticamente caso a página seja carregada com o hash na URL
    if (window.location.hash.includes("section-agendamento")) {
        openModal();
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            closeModal();
        });
    }

    appointmentModal.addEventListener("click", (e) => {
        if (e.target === appointmentModal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && appointmentModal.classList.contains("is-visible")) {
            closeModal();
        }
    });

    if (appointmentForm) {
        appointmentForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Simulação de sucesso no agendamento
            showToast("Agendamento solicitado com sucesso! Entraremos em contato.");

            setTimeout(() => {
                closeModal();
                appointmentForm.reset();
            }, 600);
        });
    }
});

// ==========================================
// 5. FILTROS E BUSCA NA PÁGINA DE ARTIGOS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("blog-search");
    const filterButtons = document.querySelectorAll(".btn-filter");
    const articleCards = document.querySelectorAll(".article-card");

    if (!searchInput && filterButtons.length === 0) return;

    const filterArticles = () => {
        const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : "";
        const activeFilter = document.querySelector(".btn-filter.active")?.getAttribute("data-filter") || "all";

        articleCards.forEach(card => {
            const category = card.getAttribute("data-category");
            const title = card.querySelector(".service-title")?.textContent.toLowerCase() || "";
            const summary = card.querySelector(".service-summary")?.textContent.toLowerCase() || "";

            const matchesCategory = (activeFilter === "all" || category === activeFilter);
            const matchesSearch = (title.includes(searchTerm) || summary.includes(searchTerm));

            if (matchesCategory && matchesSearch) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    };

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            filterArticles();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", filterArticles);
    }
});

// ==========================================
// CONTROLE DO PRELOADER (TELA DE CARREGAMENTO)
// ==========================================
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        // Pequeno atraso estético de 300ms para garantir fluidez visual
        setTimeout(() => {
            preloader.classList.add("fade-out");
        }, 300);
    }
});

const PALETA_SITE_PADRAO = {
    corDarkPrimary: '#0E1726',
    corLightPrimary: '#F8FAFC',
    corDarkSecondary: '#182232',
    corAccent: '#C59B27'
};

function aplicarCoresNoSite(paleta) {
    const root = document.documentElement;
    if (!paleta) return;

    if (paleta.corDarkPrimary) {
        root.style.setProperty('--bg-dark-primary', paleta.corDarkPrimary);
    }
    if (paleta.corLightPrimary) {
        root.style.setProperty('--bg-light-primary', paleta.corLightPrimary);
    }
    if (paleta.corDarkSecondary) {
        root.style.setProperty('--bg-dark-secondary', paleta.corDarkSecondary);
    }
    if (paleta.corAccent) {
        root.style.setProperty('--brand-accent', paleta.corAccent);
        root.style.setProperty('--brand-gold-mid', paleta.corAccent);
    }
}

function carregarPaletaDoSite() {
    let paletaFinal = { ...PALETA_SITE_PADRAO };

    try {
        const siteSalvo = localStorage.getItem('horizon_site_paleta_v1');
        const adminConfigSalvo = localStorage.getItem('horizon_crm_config_v1');

        if (siteSalvo) {
            paletaFinal = { ...paletaFinal, ...JSON.parse(siteSalvo) };
        } else if (adminConfigSalvo) {
            const cfg = JSON.parse(adminConfigSalvo);
            if (cfg?.paleta) {
                paletaFinal = { ...paletaFinal, ...cfg.paleta };
            }
        }
    } catch (err) {
        console.error('Erro ao carregar paleta do site:', err);
    }

    aplicarCoresNoSite(paletaFinal);
}

document.addEventListener('DOMContentLoaded', carregarPaletaDoSite);

window.addEventListener('horizon_site_paleta_atualizada', e => {
    if (e?.detail) {
        aplicarCoresNoSite(e.detail);
    }
});

window.addEventListener('storage', e => {
    if (e.key === 'horizon_site_paleta_v1' && e.newValue) {
        try {
            aplicarCoresNoSite(JSON.parse(e.newValue));
        } catch (err) {
            console.error('Erro ao sincronizar paleta entre abas:', err);
        }
    }
});