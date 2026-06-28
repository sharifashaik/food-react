import React, { useState, useMemo, useEffect } from "react";
import { Search, ShoppingBag, MapPin, Smartphone, CreditCard, Wallet } from "lucide-react";
import MenuCard from "./component/MenuCard";
import CartDrawer from "./component/CartDrawer";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI", sub: "Google Pay, PhonePe, Paytm", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, Rupay", icon: CreditCard },
  { id: "cod", label: "Cash on Delivery", sub: "Pay when your order arrives", icon: Wallet },
];


const CATEGORIES = ["All", "Starters", "Main Course", "Breads & Rice", "Desserts", "Beverages"];

const MENU = [
  {
    id: 1,
    name: "Veg Samosa (2 pcs)",
    category: "Starters",
    price: 89,
    rating: 4.3,
    veg: true,
    spicy: true,
    desc: "Crispy pastry triangles stuffed with spiced potatoes & peas.",
    foodishCat: "samosa",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSLYEOcFwfiiRu57Tn6fI3bj65Ew_SEjzCOc6MMlaZJW3eoc7zanBGcFSR&s=10",
  },
  {
    id: 2,
    name: "Idly Sambar (4 pcs)",
    category: "Starters",
    price: 99,
    rating: 4.5,
    veg: true,
    spicy: false,
    desc: "Soft steamed rice cakes served with sambar & coconut chutney.",
    foodishCat: "idly",
    image: "https://www.mapsofindia.com/ci-moi-images/my-india//Idli-Sambhar.jpg",
  },
  {
    id: 3,
    name: "Chicken Samosa (2 pcs)",
    category: "Starters",
    price: 119,
    rating: 4.2,
    veg: false,
    spicy: true,
    desc: "Crisp golden pastry packed with a spiced minced chicken filling.",
    foodishCat: "samosa",
    image: "https://www.faskitchen.com/wp-content/uploads/2025/03/chicken-samosa-image-final-dish-a-close-up-shot-.jpg",
  },
  {
    id: 4,
    name: "Butter Chicken",
    category: "Main Course",
    price: 329,
    rating: 4.7,
    veg: false,
    spicy: false,
    desc: "Tandoori chicken simmered in a velvety tomato-butter gravy.",
    foodishCat: "butter-chicken",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Veg Biryani",
    category: "Main Course",
    price: 259,
    rating: 4.2,
    veg: true,
    spicy: true,
    desc: "Fragrant basmati rice layered with spiced vegetables & saffron.",
    foodishCat: "biryani",
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 279,
    rating: 4.6,
    veg: true,
    spicy: false,
    desc: "Classic wood-fired pizza with mozzarella, basil & tomato sauce.",
    foodishCat: "pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    name: "Creamy Alfredo Pasta",
    category: "Main Course",
    price: 289,
    rating: 4.3,
    veg: true,
    spicy: false,
    desc: "Penne tossed in a rich parmesan cream sauce.",
    foodishCat: "pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    name: "Classic Cheese Burger",
    category: "Main Course",
    price: 199,
    rating: 4.4,
    veg: false,
    spicy: false,
    desc: "Juicy grilled patty, melted cheese, and house sauce in a soft bun.",
    foodishCat: "burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    name: "Masala Dosa",
    category: "Breads & Rice",
    price: 129,
    rating: 4.6,
    veg: true,
    spicy: true,
    desc: "Crispy rice crepe filled with spiced potato masala.",
    foodishCat: "dosa",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    name: "Steamed Rice",
    category: "Breads & Rice",
    price: 89,
    rating: 4.1,
    veg: true,
    spicy: false,
    desc: "Fluffy steamed basmati rice, the perfect side for any curry.",
    foodishCat: "rice",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 11,
    name: "Chef's Dessert Special",
    category: "Desserts",
    price: 149,
    rating: 4.8,
    veg: true,
    spicy: false,
    desc: "A daily-rotating sweet treat from our dessert counter.",
    foodishCat: "dessert",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 12,
    name: "Cold Coffee",
    category: "Beverages",
    price: 119,
    rating: 4.3,
    veg: true,
    spicy: false,
    desc: "Chilled blended coffee topped with a scoop of ice cream.",
    foodishCat: null,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    icon: "coffee",
  },
  {
    id: 13,
    name: "Mango Lassi",
    category: "Beverages",
    price: 99,
    rating: 4.5,
    veg: true,
    spicy: false,
    desc: "Creamy yogurt smoothie blended with fresh mango pulp.",
    foodishCat: null,
    image: "https://images.unsplash.com/photo-1570197788417-0e82375cafa6?auto=format&fit=crop&w=900&q=80",
    icon: "lassi",
  },
];

const FOODISH_CATEGORIES = [...new Set(MENU.map((m) => m.foodishCat).filter(Boolean))];

const currency = (n) => `₹${n.toLocaleString("en-IN")}`;

// ---------- App ----------
export default function FoodOrderApp() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState({}); // id -> qty
  const [cartOpen, setCartOpen] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [images, setImages] = useState({}); // foodishCat -> image url
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [upiId, setUpiId] = useState("");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });

  // Fetch one live photo per dish category from the Foodish API on mount
  useEffect(() => {
    FOODISH_CATEGORIES.forEach((cat) => {
      fetch(`https://foodish-api.com/api/images/${cat}`)
        .then((res) => res.json())
        .then((data) => {
          setImages((prev) => ({ ...prev, [cat]: data.image }));
        })
        .catch(() => {
          // leave missing - card will show a graceful placeholder
        });
    });
  }, []);

  const filtered = useMemo(() => {
    return MENU.filter((item) => {
      const matchCat = category === "All" || item.category === category;
      const matchQuery = item.name.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const addToCart = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id) =>
    setCart((c) => {
      const next = { ...c };
      if (next[id] <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });

  const cartItems = Object.entries(cart).map(([id, qty]) => ({
    ...MENU.find((m) => m.id === Number(id)),
    qty,
  }));
  const totalItems = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartItems.reduce((s, i) => s + i.qty * i.price, 0);
  const deliveryFee = subtotal > 0 ? (subtotal > 499 ? 0 : 40) : 0;
  const total = subtotal + deliveryFee;

  const isUpiValid = upiId.trim().includes("@");
  const isCardValid =
    card.number.replace(/\s/g, "").length >= 12 && card.expiry.length >= 4 && card.cvv.length >= 3;
  const canPlaceOrder =
    cartItems.length > 0 &&
    paymentMethod &&
    (paymentMethod === "cod" ||
      (paymentMethod === "upi" && isUpiValid) ||
      (paymentMethod === "card" && isCardValid));

  const placeOrder = () => {
    if (!canPlaceOrder) return;
    setPlaced(true);
    setTimeout(() => {
      setPlaced(false);
      setCart({});
      setCartOpen(false);
      setPaymentMethod(null);
      setUpiId("");
      setCard({ number: "", expiry: "", cvv: "" });
    }, 2200);
  };

  return (
    <div style={styles.app}>
      <style>{fontImport}</style>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerTop}>
          <div style={styles.logo}>
            <span style={styles.logoMark}>🍴</span>
            <span style={styles.logoText}>Tadka</span>
          </div>
          <div style={styles.locationBadge}>
            <MapPin size={14} />
            <span>Indiranagar, Bengaluru</span>
          </div>
        </div>
        <h1 style={styles.headline}>Hungry? We've got you.</h1>
        <p style={styles.subhead}>Order from our kitchen — fresh, fast, and full of flavour.</p>

        <div style={styles.searchBar}>
          <Search size={18} color="#8a8f98" />
          <input
            style={styles.searchInput}
            placeholder="Search for dishes, e.g. biryani, pizza..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </header>

      {/* Category tabs */}
      <nav style={styles.tabs}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            style={{
              ...styles.tab,
              ...(category === c ? styles.tabActive : {}),
            }}
          >
            {c}
          </button>
        ))}
      </nav>

      {/* Menu grid */}
      <main style={styles.grid}>
        {filtered.length === 0 && (
          <div style={styles.empty}>No dishes match “{query}”. Try another search.</div>
        )}
        {filtered.map((item) => (
          <MenuCard
            key={item.id}
            item={item}
            imageUrl={images[item.foodishCat]}
            qty={cart[item.id]}
            onAdd={addToCart}
            onRemove={removeFromCart}
            styles={styles}
          />
        ))}
      </main>

      {/* Floating cart bar */}
      {totalItems > 0 && !cartOpen && (
        <button style={styles.floatingBar} onClick={() => setCartOpen(true)}>
          <span style={styles.floatingBarLeft}>
            <ShoppingBag size={18} />
            {totalItems} item{totalItems > 1 ? "s" : ""} added
          </span>
          <span style={styles.floatingBarRight}>
            View Cart · {currency(subtotal)}
          </span>
        </button>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <CartDrawer
          cartItems={cartItems}
          images={images}
          removeFromCart={removeFromCart}
          addToCart={addToCart}
          onClose={() => setCartOpen(false)}
          placed={placed}
          paymentMethod={paymentMethod}
          PAYMENT_METHODS={PAYMENT_METHODS}
          upiId={upiId}
          setUpiId={setUpiId}
          card={card}
          setCard={setCard}
          setPaymentMethod={setPaymentMethod}
          canPlaceOrder={canPlaceOrder}
          placeOrder={placeOrder}
          currency={currency}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          total={total}
          styles={styles}
        />
      )}
    </div>
  );
}

// ---------- Styles ----------
const fontImport = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');
* { box-sizing: border-box; font-family: 'Inter', sans-serif; }
h1,h2,h3 { font-family: 'Poppins', sans-serif; }
button { cursor: pointer; font-family: inherit; }
@keyframes shimmer { 0% { background-position: 100% 0; } 100% { background-position: 0 0; } }
`;

const ORANGE = "#ff4d2d";
const DARK = "#1f1d1c";

const styles = {
  app: {
    background: "#fdf8f3",
    minHeight: "100vh",
    paddingBottom: 40,
    color: DARK,
  },
  header: {
    background: `linear-gradient(135deg, ${ORANGE} 0%, #ff7a45 100%)`,
    padding: "20px 20px 28px",
    color: "#fff",
    borderRadius: "0 0 28px 28px",
  },
  headerTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  logo: { display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: 20, fontFamily: "Poppins" },
  logoMark: { fontSize: 22 },
  logoText: { letterSpacing: 0.5 },
  locationBadge: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    background: "rgba(255,255,255,0.18)",
    padding: "6px 12px",
    borderRadius: 20,
    fontSize: 12,
  },
  headline: { fontSize: 26, fontWeight: 800, margin: "4px 0 4px" },
  subhead: { fontSize: 14, opacity: 0.9, margin: "0 0 18px" },
  searchBar: {
    background: "#fff",
    borderRadius: 14,
    padding: "12px 14px",
    display: "flex",
    alignItems: "center",
    gap: 10,
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  },
  searchInput: {
    border: "none",
    outline: "none",
    flex: 1,
    fontSize: 14,
    color: DARK,
  },
  tabs: {
    display: "flex",
    gap: 8,
    overflowX: "auto",
    padding: "18px 20px 6px",
  },
  tab: {
    border: "1px solid #e8e2da",
    background: "#fff",
    padding: "8px 16px",
    borderRadius: 20,
    fontSize: 13,
    fontWeight: 600,
    color: "#6b7280",
    whiteSpace: "nowrap",
  },
  tabActive: {
    background: DARK,
    color: "#fff",
    borderColor: DARK,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 18,
    padding: "10px 20px 100px",
  },
  empty: { color: "#9ca3af", padding: 40, textAlign: "center", gridColumn: "1/-1" },
  card: {
    background: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
    border: "1px solid #f1ece4",
  },
  imgWrap: { position: "relative", height: 160, background: "#f3ece2" },
  img: { width: "100%", height: "100%", objectFit: "cover" },
  imgSkeleton: {
    width: "100%",
    height: "100%",
    background: "linear-gradient(90deg, #f1ece4 25%, #f8f4ee 37%, #f1ece4 63%)",
    backgroundSize: "400% 100%",
    animation: "shimmer 1.4s ease infinite",
  },
  iconCard: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: `linear-gradient(135deg, ${ORANGE} 0%, #ff7a45 100%)`,
  },
  drawerIconImg: {
    width: 54,
    height: 54,
    borderRadius: 10,
    background: `linear-gradient(135deg, ${ORANGE} 0%, #ff7a45 100%)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  vegDot: {
    position: "absolute",
    top: 10,
    left: 10,
    width: 18,
    height: 18,
    borderRadius: 4,
    border: "2px solid",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  vegDotInner: { width: 8, height: 8, borderRadius: "50%" },
  spicyBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    background: "rgba(31,29,28,0.75)",
    color: "#fff",
    fontSize: 11,
    fontWeight: 600,
    padding: "4px 8px",
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    gap: 3,
  },
  cardBody: { padding: "14px 14px 16px" },
  cardTopRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 },
  itemName: { fontSize: 15.5, fontWeight: 600, margin: 0 },
  rating: {
    display: "flex",
    alignItems: "center",
    gap: 3,
    fontSize: 12,
    fontWeight: 600,
    background: "#fff7e0",
    padding: "3px 7px",
    borderRadius: 10,
    flexShrink: 0,
  },
  itemDesc: {
    fontSize: 12.5,
    color: "#8a8f98",
    margin: "6px 0 14px",
    lineHeight: 1.4,
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  cardBottomRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  price: { fontWeight: 700, fontSize: 15 },
  addBtn: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    background: "#fff",
    border: `1.5px solid ${ORANGE}`,
    color: ORANGE,
    fontWeight: 700,
    fontSize: 13,
    padding: "7px 14px",
    borderRadius: 10,
  },
  qtyControl: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: ORANGE,
    borderRadius: 10,
    padding: "4px 8px",
  },
  qtyBtn: {
    background: "rgba(255,255,255,0.25)",
    border: "none",
    color: "#fff",
    width: 22,
    height: 22,
    borderRadius: 6,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyNum: { color: "#fff", fontWeight: 700, fontSize: 13, minWidth: 14, textAlign: "center" },
  floatingBar: {
    position: "fixed",
    bottom: 18,
    left: 20,
    right: 20,
    maxWidth: 460,
    margin: "0 auto",
    background: DARK,
    color: "#fff",
    borderRadius: 14,
    padding: "16px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    border: "none",
    fontWeight: 600,
    fontSize: 14,
  },
  floatingBarLeft: { display: "flex", alignItems: "center", gap: 8 },
  floatingBarRight: { color: "#ffb98f" },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "flex-end",
    zIndex: 50,
  },
  drawer: {
    width: "100%",
    maxWidth: 420,
    background: "#fff",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    padding: 20,
    overflowY: "auto",
  },
  drawerHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  drawerTitle: { margin: 0, fontSize: 20, fontWeight: 700 },
  closeBtn: { background: "#f3f4f6", border: "none", borderRadius: 8, padding: 6, display: "flex" },
  drawerList: { display: "flex", flexDirection: "column", gap: 14, marginBottom: 16 },
  drawerItem: { display: "flex", alignItems: "center", gap: 12 },
  drawerImg: { width: 54, height: 54, borderRadius: 10, objectFit: "cover" },
  billBox: {
    background: "#fdf8f3",
    borderRadius: 14,
    padding: 16,
    marginTop: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  billRow: { display: "flex", justifyContent: "space-between", fontSize: 14, color: "#4b5563" },
  billTotal: { fontWeight: 700, fontSize: 16, color: DARK, borderTop: "1px dashed #e5e0d8", paddingTop: 10 },
  etaRow: { display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "#6b7280" },
  placeOrderBtn: {
    marginTop: 14,
    background: ORANGE,
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "15px",
    fontWeight: 700,
    fontSize: 15,
  },
  placeOrderBtnDisabled: {
    background: "#e5e0d8",
    color: "#a3a3a3",
  },
  paymentSection: { marginTop: 18 },
  paymentTitle: { fontSize: 14.5, fontWeight: 700, margin: "0 0 10px" },
  paymentList: { display: "flex", flexDirection: "column", gap: 8 },
  paymentOption: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    border: "1.5px solid #e8e2da",
    background: "#fff",
    borderRadius: 12,
    padding: "10px 12px",
    textAlign: "left",
  },
  paymentOptionActive: {
    borderColor: ORANGE,
    background: "#fff3ee",
  },
  paymentIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 9,
    background: "#fff0e9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  paymentLabel: { fontSize: 13.5, fontWeight: 600, color: DARK },
  paymentSub: { fontSize: 11.5, color: "#9ca3af", marginTop: 1 },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: "50%",
    border: "2px solid #d7d1c7",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  radioOuterActive: {
    background: ORANGE,
    borderColor: ORANGE,
  },
  paymentInput: {
    width: "100%",
    border: "1.5px solid #e8e2da",
    borderRadius: 10,
    padding: "11px 12px",
    fontSize: 13.5,
    marginTop: 10,
    outline: "none",
  },
  cardFields: { display: "flex", flexDirection: "column" },
  placedBox: { margin: "auto", textAlign: "center", padding: 30 },
  placedEmoji: { fontSize: 42 },
};
