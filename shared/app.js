(() => {
  const CART_KEY = "moxiora_cart";

  const readCart = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const writeCart = (cart) => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadges(cart);
  };

  const formatMoney = (value) => `$${Number(value || 0).toFixed(2)}`;

  const updateCartBadges = (cart = readCart()) => {
    const count = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    document.querySelectorAll("[data-icon='shopping_bag']").forEach((icon) => {
      const host = icon.parentElement?.tagName === "BUTTON" ? icon.parentElement : icon;
      host.setAttribute("title", `Bag (${count})`);
      host.style.position = "relative";

      let badge = host.querySelector(".js-cart-badge");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "js-cart-badge";
        Object.assign(badge.style, {
          position: "absolute",
          top: "-8px",
          right: "-10px",
          background: "#1C1B1A",
          color: "#fff",
          borderRadius: "9999px",
          minWidth: "16px",
          height: "16px",
          fontSize: "10px",
          lineHeight: "16px",
          textAlign: "center",
          padding: "0 4px",
          display: "none",
        });
        host.appendChild(badge);
      }

      badge.textContent = String(count);
      badge.style.display = count > 0 ? "inline-block" : "none";
      host.style.cursor = "pointer";
      host.onclick = () => {
        const target = window.innerWidth < 768
          ? "../your_bag_mobile_moxiora/code.html"
          : "../your_bag_moxiora/code.html";
        window.location.href = target;
      };
    });
  };

  const currentProduct = () => {
    const titleEl = document.querySelector("h1");
    const priceEl = Array.from(document.querySelectorAll("p, span, button")).find((el) =>
      /\$\s?\d+/.test(el.textContent || "")
    );
    const imageEl = document.querySelector("main img");
    const activeSizeButton =
      document.querySelector("[data-size].is-active") ||
      Array.from(document.querySelectorAll("button")).find((b) =>
        b.className.includes("border-primary") && /^(XS|S|M|L|XL|EU)/i.test((b.textContent || "").trim())
      );

    const title = (titleEl?.textContent || "Moxiora Piece").trim();
    const priceText = (priceEl?.textContent || "$0").replace(/[^0-9.]/g, "");
    const price = Number(priceText || 0);
    const image = imageEl?.getAttribute("src") || "";
    const size = (activeSizeButton?.textContent || "OS").trim();
    return { title, price, image, size };
  };

  const enableSizeSelection = () => {
    const sizeButtons = Array.from(document.querySelectorAll("button")).filter((btn) =>
      /^(XS|S|M|L|XL|EU\s?\d+)/i.test((btn.textContent || "").trim())
    );
    sizeButtons.forEach((btn, idx) => {
      btn.dataset.size = (btn.textContent || "").trim();
      if (idx === 0 && !sizeButtons.some((b) => b.classList.contains("is-active"))) {
        btn.classList.add("is-active");
      }
      btn.addEventListener("click", () => {
        sizeButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.style.borderColor = "#ccc6bd";
          b.style.color = "#7b766f";
        });
        btn.classList.add("is-active");
        btn.style.borderColor = "#1C1B1A";
        btn.style.color = "#1C1B1A";
      });
    });
  };

  const addCurrentProductToCart = () => {
    const product = currentProduct();
    const cart = readCart();
    const existing = cart.find((item) => item.title === product.title && item.size === product.size);
    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty: 1 });
    writeCart(cart);
    alert(`${product.title} (${product.size}) added to bag.`);
  };

  const wireAddToBagButtons = () => {
    const addButtons = Array.from(document.querySelectorAll("button")).filter((btn) =>
      /add to bag/i.test(btn.textContent || "")
    );
    addButtons.forEach((btn) => btn.addEventListener("click", addCurrentProductToCart));
  };

  const renderBag = () => {
    const cart = readCart();
    const lineContainer =
      document.querySelector(".hide-scrollbar") ||
      Array.from(document.querySelectorAll("div")).find((el) => el.className.includes("overflow-y-auto"));
    if (!lineContainer) return;

    if (cart.length === 0) {
      lineContainer.innerHTML = `<p style="padding:16px;color:#7b766f;text-transform:uppercase;letter-spacing:.08em;font-size:12px;">Your bag is empty.</p>`;
    } else {
      lineContainer.innerHTML = cart
        .map(
          (item, i) => `
            <div style="display:flex;gap:16px;border-bottom:1px solid #e6e2e1;padding-bottom:16px;margin-bottom:16px;">
              <img src="${item.image}" alt="${item.title}" style="width:72px;height:92px;object-fit:cover;background:#f1edec;" />
              <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <h4 style="margin:0;font-size:14px;text-transform:uppercase;">${item.title}</h4>
                  <span>${formatMoney(item.price)}</span>
                </div>
                <p style="margin:4px 0 10px;color:#7b766f;font-size:11px;text-transform:uppercase;">Size: ${item.size}</p>
                <div style="display:flex;align-items:center;gap:10px;">
                  <button data-cart-action="dec" data-index="${i}" style="border:1px solid #ccc6bd;padding:4px 8px;">-</button>
                  <span style="min-width:24px;text-align:center;">${item.qty}</span>
                  <button data-cart-action="inc" data-index="${i}" style="border:1px solid #ccc6bd;padding:4px 8px;">+</button>
                  <button data-cart-action="remove" data-index="${i}" style="margin-left:auto;text-decoration:underline;text-transform:uppercase;font-size:11px;">Remove</button>
                </div>
              </div>
            </div>`
        )
        .join("");
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const subtotalEl = Array.from(document.querySelectorAll("span")).find(
      (el) => /\$\d/.test(el.textContent || "") && el.textContent.includes(".")
    ) || Array.from(document.querySelectorAll("span")).find((el) => /\$\d/.test(el.textContent || ""));
    if (subtotalEl) subtotalEl.textContent = formatMoney(subtotal);

    const bagCountEl = Array.from(document.querySelectorAll("h2")).find((el) => /bag/i.test(el.textContent || ""));
    if (bagCountEl) {
      const qty = cart.reduce((sum, item) => sum + item.qty, 0);
      bagCountEl.textContent = `BAG (${qty})`;
    }
  };

  const wireBagActions = () => {
    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const button = target.closest("[data-cart-action]");
      if (!button) return;

      const index = Number(button.getAttribute("data-index"));
      const action = button.getAttribute("data-cart-action");
      const cart = readCart();
      if (!cart[index]) return;

      if (action === "inc") cart[index].qty += 1;
      if (action === "dec") cart[index].qty = Math.max(1, cart[index].qty - 1);
      if (action === "remove") cart.splice(index, 1);

      writeCart(cart);
      renderBag();
    });
  };

  const init = () => {
    enableSizeSelection();
    wireAddToBagButtons();
    wireBagActions();
    renderBag();
    updateCartBadges();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
