// Cart and payment pages

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('cartPage')) initCartPage();
  if (document.getElementById('paymentPage')) initPaymentPage();
});

function initCartPage() {
  const rowsEl = document.getElementById('cartRows');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartContent = document.getElementById('cartContent');
  const itemsCountEl = document.getElementById('cartItemsCount');
  const totalEl = document.getElementById('cartTotal');
  const walletEl = document.getElementById('walletBalance');

  function render() {
    const cart = getCart();
    rowsEl.innerHTML = '';

    if (!cart.length) {
      cartEmpty.classList.remove('hidden');
      cartContent.classList.add('hidden');
      return;
    }

    cartEmpty.classList.add('hidden');
    cartContent.classList.remove('hidden');

    let total = 0;
    let count = 0;

    cart.forEach((item) => {
      const lineTotal = item.price * item.quantity;
      total += lineTotal;
      count += item.quantity;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${item.name}</td>
        <td>${item.chef || '-'}</td>
        <td>${item.quantity}</td>
        <td>${formatCurrency(item.price)}</td>
        <td>${formatCurrency(lineTotal)}</td>
        <td><button class="btn btn-soft" data-remove="${item.id}">Remove</button></td>
      `;
      rowsEl.appendChild(tr);
    });

    itemsCountEl.textContent = count;
    totalEl.textContent = formatCurrency(total);
    walletEl.textContent = formatCurrency(getWalletBalance());
  }

  rowsEl.onclick = (e) => {
    const btn = e.target.closest('button[data-remove]');
    if (!btn) return;
    const id = btn.getAttribute('data-remove');
    removeFromCart(id);
    render();
  };

  render();
}

function initPaymentPage() {
  const summaryList = document.getElementById('paymentSummary');
  const totalEl = document.getElementById('paymentTotal');
  const walletEl = document.getElementById('paymentWallet');
  const msgEl = document.getElementById('paymentMessage');
  const payBtn = document.getElementById('payNowBtn');

  const cart = getCart();
  const wallet = getWalletBalance();
  let total = 0;

  summaryList.innerHTML = '';

  cart.forEach((item) => {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;
    const li = document.createElement('li');
    li.textContent = `${item.quantity} x ${item.name} – ${formatCurrency(
      lineTotal
    )}`;
    summaryList.appendChild(li);
  });

  totalEl.textContent = formatCurrency(total);
  walletEl.textContent = formatCurrency(wallet);

  payBtn.addEventListener('click', () => {
    if (!cart.length) {
      msgEl.textContent = 'Your cart is empty.';
      msgEl.classList.remove('hidden');
      msgEl.classList.add('error');
      return;
    }

    if (wallet < total) {
      msgEl.textContent = 'Insufficient wallet balance.';
      msgEl.classList.remove('hidden');
      msgEl.classList.add('error');
      return;
    }

    setWalletBalance(wallet - total);
    clearCart();
    msgEl.textContent = 'Payment successful! Your order is on the way.';
    msgEl.classList.remove('hidden', 'error');
    msgEl.classList.add('success');

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1200);
  });
}