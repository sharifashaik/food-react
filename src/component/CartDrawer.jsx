import React from "react";
import { X, Coffee, Clock, Minus, Plus } from "lucide-react";
import PaymentSelector from "./PaymentSelector";

export default function CartDrawer({
  cartItems,
  images,
  removeFromCart,
  addToCart,
  onClose,
  placed,
  paymentMethod,
  PAYMENT_METHODS,
  upiId,
  setUpiId,
  card,
  setCard,
  setPaymentMethod,
  canPlaceOrder,
  placeOrder,
  currency,
  subtotal,
  deliveryFee,
  total,
  styles,
}) {
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div style={styles.drawerHeader}>
          <h2 style={styles.drawerTitle}>Your Order</h2>
          <button style={styles.closeBtn} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {placed ? (
          <div style={styles.placedBox}>
            <div style={styles.placedEmoji}>✅</div>
            <h3 style={{ margin: "8px 0 4px" }}>Order placed!</h3>
            <p style={{ color: "#6b7280", fontSize: 14 }}>
              Your food is being prepared. Estimated delivery in 35 mins.
            </p>
            <p style={{ color: "#6b7280", fontSize: 13, marginTop: 6 }}>
              Paying via{" "}
              <strong style={{ color: styles.app.color }}>
                {PAYMENT_METHODS.find((p) => p.id === paymentMethod)?.label}
              </strong>
            </p>
          </div>
        ) : cartItems.length === 0 ? (
          <div style={styles.placedBox}>
            <div style={styles.placedEmoji}>🛍️</div>
            <h3 style={{ margin: "8px 0 4px" }}>Your cart is empty</h3>
            <p style={{ color: "#6b7280", fontSize: 14 }}>Add some delicious food to get started.</p>
          </div>
        ) : (
          <>
            <div style={styles.drawerList}>
              {cartItems.map((item) => {
                const photo = item.image || (item.foodishCat ? images[item.foodishCat] : "");
                return (
                  <div key={item.id} style={styles.drawerItem}>
                    {photo ? (
                      <img src={photo} alt={item.name} style={styles.drawerImg} />
                    ) : (
                      <div style={styles.drawerIconImg}>
                        <Coffee size={20} color="#fff" />
                      </div>
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={styles.itemName}>{item.name}</div>
                      <div style={{ color: "#6b7280", fontSize: 13 }}>{currency(item.price)} each</div>
                    </div>
                    <div style={styles.qtyControl}>
                      <button style={styles.qtyBtn} onClick={() => removeFromCart(item.id)}>
                        <Minus size={14} />
                      </button>
                      <span style={styles.qtyNum}>{item.qty}</span>
                      <button style={styles.qtyBtn} onClick={() => addToCart(item.id)}>
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={styles.billBox}>
              <div style={styles.billRow}>
                <span>Item total</span>
                <span>{currency(subtotal)}</span>
              </div>
              <div style={styles.billRow}>
                <span>Delivery fee</span>
                <span>{deliveryFee === 0 ? "FREE" : currency(deliveryFee)}</span>
              </div>
              <div style={{ ...styles.billRow, ...styles.billTotal }}>
                <span>To pay</span>
                <span>{currency(total)}</span>
              </div>
              <div style={styles.etaRow}>
                <Clock size={14} /> Delivery in 30–40 mins
              </div>
            </div>

            <PaymentSelector
              PAYMENT_METHODS={PAYMENT_METHODS}
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              upiId={upiId}
              setUpiId={setUpiId}
              card={card}
              setCard={setCard}
              styles={styles}
            />

            <button
              style={{
                ...styles.placeOrderBtn,
                ...(canPlaceOrder ? {} : styles.placeOrderBtnDisabled),
              }}
              disabled={!canPlaceOrder}
              onClick={placeOrder}
            >
              {paymentMethod
                ? `Place Order · ${currency(total)}`
                : "Select a payment method"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
