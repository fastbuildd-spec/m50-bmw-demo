/* M50 — интерактив прототипа: аккордеоны, WhatsApp-ссылки, форма */
(function () {
  "use strict";

  document.documentElement.classList.add("js");
  var WA_NUMBER = "79219420656";

  /* --- Мобильное меню --- */
  var burger = document.querySelector(".burger");
  var mobileNav = document.getElementById("mobileNav");
  var header = document.querySelector(".header");
  if (burger && mobileNav && header) {
    function closeMenu() {
      header.classList.remove("nav-open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
    burger.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) {
        closeMenu();
        burger.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (header.classList.contains("nav-open") && !header.contains(e.target)) {
        closeMenu();
      }
    });
    var mq = window.matchMedia("(min-width: 1025px)");
    mq.addEventListener("change", function (e) { if (e.matches) closeMenu(); });
  }

  /* --- Аккордеон услуг --- */
  document.querySelectorAll(".svc-head").forEach(function (head) {
    head.addEventListener("click", function () {
      var group = head.closest(".svc-group");
      var open = group.classList.toggle("open");
      head.setAttribute("aria-expanded", String(open));
    });
  });

  /* --- FAQ --- */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  /* --- WhatsApp-ссылки услуг: подставляем название услуги в текст сообщения --- */
  document.querySelectorAll("[data-service]").forEach(function (link) {
    var service = link.getAttribute("data-service");
    var text = "Здравствуйте! Интересует: " + service + ". Подскажите стоимость.";
    link.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  });

  /* --- Появление блоков при скролле --- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revealIO.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* --- Подсветка активного пункта меню при скролле --- */
  var links = document.querySelectorAll(".nav a, .mobile-nav a.mnav-link");
  var sections = ["services", "process", "reviews", "contacts", "transparent", "faq"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* --- Форма записи: валидация + WhatsApp --- */
  var form = document.getElementById("bookForm");
  if (!form) return;

  var car = document.getElementById("f-car");
  var problem = document.getElementById("f-problem");
  var phone = document.getElementById("f-phone");
  var msg = document.getElementById("form-msg");

  function setErr(input, errId, bad) {
    var el = document.getElementById(errId);
    if (el) el.classList.toggle("show", bad);
    input.setAttribute("aria-invalid", bad ? "true" : "false");
    return !bad;
  }

  function digits(v) { return v.replace(/\D/g, ""); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var okCar = setErr(car, "err-car", car.value.trim().length < 3);
    var okProblem = setErr(problem, "err-problem", problem.value.trim().length < 5);
    var okPhone = setErr(phone, "err-phone", digits(phone.value).length < 10);
    if (!(okCar && okProblem && okPhone)) {
      msg.textContent = "Проверьте выделенные поля и попробуйте ещё раз.";
      msg.classList.add("show");
      return;
    }
    msg.classList.remove("show");
    var text =
      "Здравствуйте! Хочу записаться в M50.\n" +
      "Автомобиль: " + car.value.trim() + "\n" +
      "Что беспокоит: " + problem.value.trim() + "\n" +
      "Мой телефон: " + phone.value.trim();
    window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  });

  [car, problem, phone].forEach(function (input) {
    input.addEventListener("input", function () {
      input.removeAttribute("aria-invalid");
      var err = input.parentElement.querySelector(".err");
      if (err) err.classList.remove("show");
    });
  });
})();
