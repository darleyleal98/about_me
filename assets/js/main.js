"use strict";
(function () {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("nav");
    const main = document.querySelector("main");
    const footer = document.querySelector(".site-footer");
    const year = document.getElementById("ano");
    const desktop = window.matchMedia("(min-width: 900px)");
    if (year) {
        const value = String(new Date().getFullYear());
        year.textContent = value;
        year.setAttribute("datetime", value);
    }
    function setInert(locked) {
        if (main instanceof HTMLElement)
            main.inert = locked;
        if (footer instanceof HTMLElement)
            footer.inert = locked;
    }
    function closeMenu() {
        if (!nav || !(toggle instanceof HTMLElement))
            return;
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
        document.body.classList.remove("menu-open");
        document.documentElement.classList.remove("menu-open");
        setInert(false);
    }
    function openMenu() {
        if (!nav || !(toggle instanceof HTMLElement))
            return;
        nav.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Fechar menu");
        document.body.classList.add("menu-open");
        document.documentElement.classList.add("menu-open");
        if (!desktop.matches) {
            setInert(true);
            const first = nav.querySelector("a");
            if (first instanceof HTMLElement)
                first.focus();
        }
    }
    if (toggle instanceof HTMLElement && nav) {
        toggle.addEventListener("click", function () {
            if (nav.classList.contains("is-open"))
                closeMenu();
            else
                openMenu();
        });
        nav.addEventListener("click", function (event) {
            const target = event.target;
            if (target instanceof Element && target.closest("a"))
                closeMenu();
        });
        document.addEventListener("keydown", function (event) {
            if (event.key !== "Escape" || !nav.classList.contains("is-open"))
                return;
            closeMenu();
            toggle.focus();
        });
    }
    function onDesktopChange(event) {
        if (event.matches)
            closeMenu();
    }
    if (typeof desktop.addEventListener === "function") {
        desktop.addEventListener("change", onDesktopChange);
    }
    else {
        const legacy = desktop;
        if (legacy.addListener)
            legacy.addListener(onDesktopChange);
    }
    const links = Array.from(document.querySelectorAll(".desk-nav a, .mobile-nav a"));
    const sections = links
        .map(function (link) {
        const href = link.getAttribute("href") || "";
        if (href.charAt(0) !== "#")
            return null;
        return document.querySelector(href);
    })
        .filter(function (section) {
        return section !== null;
    });
    if (sections.length && "IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting)
                    return;
                links.forEach(function (link) {
                    const current = link.getAttribute("href") === "#" + entry.target.id;
                    if (current)
                        link.setAttribute("aria-current", "true");
                    else
                        link.removeAttribute("aria-current");
                });
            });
        }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = document.querySelectorAll(".reveal");
    function showReveal(el) {
        el.classList.add("is-in");
    }
    if (!reduceMotion && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting)
                    return;
                showReveal(entry.target);
                revealObserver.unobserve(entry.target);
            });
        }, { threshold: 0.12 });
        Array.prototype.forEach.call(reveals, function (el) {
            const rect = el.getBoundingClientRect();
            const viewH = window.innerHeight || document.documentElement.clientHeight;
            const visible = Math.min(rect.bottom, viewH) - Math.max(rect.top, 0);
            if (visible >= Math.min(rect.height, viewH) * 0.12)
                showReveal(el);
            else
                revealObserver.observe(el);
        });
    }
    else {
        Array.prototype.forEach.call(reveals, function (el) {
            el.classList.add("is-in");
        });
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-reel]"), function (reel) {
        const cards = Array.prototype.slice.call(reel.querySelectorAll(".reel-card"));
        const stage = reel.querySelector(".reel-stage");
        const dots = reel.querySelector(".reel-dots");
        const prev = reel.querySelector(".is-prev");
        const next = reel.querySelector(".is-next");
        let index = 0;
        let startX = null;
        if (!cards.length || !dots)
            return;
        const dotList = dots;
        cards.forEach(function (card, position) {
            const button = document.createElement("button");
            button.className = "reel-dot";
            button.type = "button";
            button.setAttribute("aria-label", "Card " + (position + 1) + " de " + cards.length);
            button.addEventListener("click", function () { show(position); });
            dotList.appendChild(button);
        });
        function show(nextIndex) {
            index = (nextIndex + cards.length) % cards.length;
            cards.forEach(function (card, position) {
                const on = position === index;
                card.classList.toggle("is-active", on);
                card.setAttribute("aria-hidden", on ? "false" : "true");
                if (on)
                    card.removeAttribute("inert");
                else
                    card.setAttribute("inert", "");
            });
            Array.prototype.forEach.call(dotList.children, function (button, position) {
                if (position === index)
                    button.setAttribute("aria-current", "true");
                else
                    button.removeAttribute("aria-current");
            });
        }
        if (prev)
            prev.addEventListener("click", function () { show(index - 1); });
        if (next)
            next.addEventListener("click", function () { show(index + 1); });
        if (stage) {
            stage.addEventListener("pointerdown", function (event) {
                if (event instanceof PointerEvent)
                    startX = event.clientX;
            });
            stage.addEventListener("pointerup", function (event) {
                if (!(event instanceof PointerEvent) || startX == null)
                    return;
                const delta = event.clientX - startX;
                startX = null;
                if (Math.abs(delta) > 40)
                    show(delta < 0 ? index + 1 : index - 1);
            });
        }
        show(0);
    });
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.getRegistrations().then(function (regs) {
            regs.forEach(function (reg) {
                reg.unregister();
            });
        });
    }
    if (window.caches) {
        caches.keys().then(function (keys) {
            keys.forEach(function (key) {
                caches.delete(key);
            });
        });
    }
})();
