const listProducts = document.querySelector(".list-products");
const totalElement = document.querySelector(".total");

const parsePrice = (priceText) => {
  const value = Number.parseFloat(priceText.replace(/[^\d.]/g, ""));
  return Number.isNaN(value) ? 0 : value;
};

const updateTotal = () => {
  let total = 0;
  const cards = document.querySelectorAll(".list-products .card");

  cards.forEach((card) => {
    const priceText = card.querySelector(".unit-price")?.textContent ?? "0";
    const quantityText = card.querySelector(".quantity")?.textContent ?? "0";
    const unitPrice = parsePrice(priceText);
    const quantity = Number.parseInt(quantityText, 10) || 0;
    total += unitPrice * quantity;
  });

  totalElement.textContent = `${total} $`;
};

const updateQuantity = (card, delta) => {
  const quantityElement = card.querySelector(".quantity");
  if (!quantityElement) {
    return;
  }

  const current = Number.parseInt(quantityElement.textContent, 10) || 0;
  const next = Math.max(0, current + delta);
  quantityElement.textContent = String(next);
  updateTotal();
};

const deleteCard = (card) => {
  const wrapper = card.closest(".card-body");
  if (wrapper) {
    wrapper.remove();
  }
  updateTotal();
};

const toggleLike = (icon) => {
  icon.classList.toggle("liked");
};

if (listProducts) {
  listProducts.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const card = target.closest(".card");
    if (!card) {
      return;
    }

    if (target.classList.contains("fa-plus-circle")) {
      updateQuantity(card, 1);
      return;
    }

    if (target.classList.contains("fa-minus-circle")) {
      updateQuantity(card, -1);
      return;
    }

    if (target.classList.contains("fa-trash-alt")) {
      deleteCard(card);
      return;
    }

    if (target.classList.contains("fa-heart")) {
      toggleLike(target);
    }
  });
}

updateTotal();
