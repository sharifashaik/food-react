import React from "react";
import { Check } from "lucide-react";

export default function PaymentSelector({
  PAYMENT_METHODS,
  paymentMethod,
  setPaymentMethod,
  upiId,
  setUpiId,
  card,
  setCard,
  styles,
}) {
  return (
    <div style={styles.paymentSection}>
      <h3 style={styles.paymentTitle}>Payment Method</h3>
      <div style={styles.paymentList}>
        {PAYMENT_METHODS.map((pm) => {
          const Icon = pm.icon;
          const active = paymentMethod === pm.id;
          return (
            <button
              key={pm.id}
              onClick={() => setPaymentMethod(pm.id)}
              style={{
                ...styles.paymentOption,
                ...(active ? styles.paymentOptionActive : {}),
              }}
            >
              <span style={styles.paymentIconWrap}>
                <Icon size={18} color={active ? "#fff" : "#ff4d2d"} />
              </span>
              <span style={{ flex: 1, textAlign: "left" }}>
                <div style={styles.paymentLabel}>{pm.label}</div>
                <div style={styles.paymentSub}>{pm.sub}</div>
              </span>
              <span
                style={{
                  ...styles.radioOuter,
                  ...(active ? styles.radioOuterActive : {}),
                }}
              >
                {active && <Check size={12} color="#fff" strokeWidth={3} />}
              </span>
            </button>
          );
        })}
      </div>

      {paymentMethod === "upi" && (
        <input
          style={styles.paymentInput}
          placeholder="yourname@upi"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
        />
      )}

      {paymentMethod === "card" && (
        <div style={styles.cardFields}>
          <input
            style={styles.paymentInput}
            placeholder="Card number"
            inputMode="numeric"
            maxLength={19}
            value={card.number}
            onChange={(e) => setCard((c) => ({ ...c, number: e.target.value }))}
          />
          <div style={{ display: "flex", gap: 10 }}>
            <input
              style={{ ...styles.paymentInput, flex: 1 }}
              placeholder="MM/YY"
              maxLength={5}
              value={card.expiry}
              onChange={(e) => setCard((c) => ({ ...c, expiry: e.target.value }))}
            />
            <input
              style={{ ...styles.paymentInput, flex: 1 }}
              placeholder="CVV"
              inputMode="numeric"
              maxLength={4}
              value={card.cvv}
              onChange={(e) => setCard((c) => ({ ...c, cvv: e.target.value }))}
            />
          </div>
        </div>
      )}
    </div>
  );
}
