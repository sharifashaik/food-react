import React from "react";
import { Star, Flame, Coffee, Plus, Minus } from "lucide-react";

export default function MenuCard({
  item,
  imageUrl,
  qty,
  onAdd,
  onRemove,
  styles,
}) {
  const photo = item.image || imageUrl;

  return (
    <div style={styles.card}>
      <div style={styles.imgWrap}>
        {photo ? (
          <img src={photo} alt={item.name} style={styles.img} />
        ) : item.foodishCat ? (
          <div style={styles.imgSkeleton} />
        ) : (
          <div style={styles.iconCard}>
            <Coffee size={40} color="#fff" />
          </div>
        )}
        <span
          style={{
            ...styles.vegDot,
            borderColor: item.veg ? "#0f9d58" : "#d23f31",
          }}
        >
          <span
            style={{
              ...styles.vegDotInner,
              background: item.veg ? "#0f9d58" : "#d23f31",
            }}
          />
        </span>
        {item.spicy && (
          <span style={styles.spicyBadge}>
            <Flame size={12} /> Spicy
          </span>
        )}
      </div>
      <div style={styles.cardBody}>
        <div style={styles.cardTopRow}>
          <h3 style={styles.itemName}>{item.name}</h3>
          <span style={styles.rating}>
            <Star size={12} fill="#ffb100" color="#ffb100" /> {item.rating}
          </span>
        </div>
        <p style={styles.itemDesc}>{item.desc}</p>
        <div style={styles.cardBottomRow}>
          <span style={styles.price}>₹{item.price.toLocaleString("en-IN")}</span>
          {qty ? (
            <div style={styles.qtyControl}>
              <button style={styles.qtyBtn} onClick={() => onRemove(item.id)}>
                <Minus size={14} />
              </button>
              <span style={styles.qtyNum}>{qty}</span>
              <button style={styles.qtyBtn} onClick={() => onAdd(item.id)}>
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button style={styles.addBtn} onClick={() => onAdd(item.id)}>
              <Plus size={14} /> Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
