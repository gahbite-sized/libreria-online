import { useCart } from '../hooks/useCart';
import styles from './CartSidebar.module.css';

export default function CartSidebar() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQty, total, clearCart } = useCart();

  function handleCheckout() {
    alert('¡Gracias por tu compra! (Demo — no se procesó pago)');
    clearCart();
    setIsOpen(false);
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`} aria-label="Carrito de compras">
        <div className={styles.header}>
          <h2 className={styles.title}>🛒 Mi carrito</h2>
          <button
            className={styles.closeBtn}
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar carrito"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>📭</span>
            <p>Tu carrito está vacío.</p>
            <p className={styles.emptyHint}>Agrega libros desde el catálogo.</p>
          </div>
        ) : (
          <>
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.id} className={styles.item}>
                  <div className={styles.itemInfo}>
                    <p className={styles.itemTitle}>{item.title}</p>
                    <p className={styles.itemAuthor}>{item.author}</p>
                    <p className={styles.itemPrice}>${item.price} c/u</p>
                  </div>
                  <div className={styles.itemControls}>
                    <div className={styles.qtyControl}>
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        aria-label="Reducir cantidad"
                        disabled={item.qty <= 1}
                      >−</button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        aria-label="Aumentar cantidad"
                      >+</button>
                    </div>
                    <button
                      className={styles.removeBtn}
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Eliminar ${item.title}`}
                    >
                      🗑️
                    </button>
                  </div>
                  <p className={styles.itemTotal}>
                    Subtotal: <strong>${(parseFloat(item.price) * item.qty).toFixed(2)}</strong>
                  </p>
                </li>
              ))}
            </ul>

            <div className={styles.footer}>
              <div className={styles.totalRow}>
                <span>Total</span>
                <strong className={styles.totalAmount}>${total.toFixed(2)}</strong>
              </div>
              <button className={styles.checkoutBtn} onClick={handleCheckout}>
                Proceder al pago
              </button>
              <button className={styles.clearBtn} onClick={clearCart}>
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
