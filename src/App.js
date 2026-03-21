import { useState, useEffect } from "react";

// ─── Storage Utilities ───────────────────────────────────────────────────────
const storage = {
  getTrips: () => JSON.parse(localStorage.getItem("travel_trips") || "[]"),
  saveTrips: (trips) => localStorage.setItem("travel_trips", JSON.stringify(trips)),
  getItinerary: (tripId) => JSON.parse(localStorage.getItem(`itinerary_${tripId}`) || "[]"),
  saveItinerary: (tripId, items) => localStorage.setItem(`itinerary_${tripId}`, JSON.stringify(items)),
  getExpenses: (tripId) => JSON.parse(localStorage.getItem(`expenses_${tripId}`) || "[]"),
  saveExpenses: (tripId, items) => localStorage.setItem(`expenses_${tripId}`, JSON.stringify(items)),
};

// ─── Destination Images (Unsplash) ───────────────────────────────────────────
const destinations = [
  { name: "Santorini", country: "Greece", img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&q=80", tag: "Island" },
  { name: "Kyoto", country: "Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80", tag: "Culture" },
  { name: "Patagonia", country: "Argentina", img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80", tag: "Adventure" },
  { name: "Amalfi", country: "Italy", img: "https://images.unsplash.com/photo-1533606688076-b6683a5f59f1?w=400&q=80", tag: "Coastal" },
  { name: "Marrakech", country: "Morocco", img: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=400&q=80", tag: "Exotic" },
  { name: "Bali", country: "Indonesia", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80", tag: "Tropical" },
];

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar({ page, setPage, selectedTrip }) {
  return (
    <nav style={{
      background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)",
      padding: "0 2rem",
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      boxShadow: "0 4px 20px rgba(37,99,235,0.3)",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div
        onClick={() => setPage("dashboard")}
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}
      >
        <span style={{ fontSize: "1.5rem" }}>✈️</span>
        <span style={{
          fontFamily: "'Georgia', serif",
          fontWeight: "700",
          fontSize: "1.3rem",
          color: "#fff",
          letterSpacing: "-0.5px",
        }}>Travel Planner</span>
      </div>

      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <NavBtn active={page === "dashboard"} onClick={() => setPage("dashboard")}>Dashboard</NavBtn>
        <NavBtn active={page === "add"} onClick={() => setPage("add")}>+ Add Trip</NavBtn>
        {selectedTrip && (
          <>
            <NavBtn active={page === "details"} onClick={() => setPage("details")}>Trip Details</NavBtn>
            <NavBtn active={page === "itinerary"} onClick={() => setPage("itinerary")}>Itinerary</NavBtn>
            <NavBtn active={page === "budget"} onClick={() => setPage("budget")}>Budget</NavBtn>
          </>
        )}
      </div>
    </nav>
  );
}

function NavBtn({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "7px 16px",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer",
        fontFamily: "inherit",
        fontSize: "0.85rem",
        fontWeight: "600",
        background: active ? "rgba(255,255,255,0.2)" : "transparent",
        color: "#fff",
        transition: "all 0.2s",
        backdropFilter: active ? "blur(4px)" : "none",
      }}
      onMouseEnter={e => { if (!active) e.target.style.background = "rgba(255,255,255,0.1)"; }}
      onMouseLeave={e => { if (!active) e.target.style.background = "transparent"; }}
    >
      {children}
    </button>
  );
}

// ─── TripCard ────────────────────────────────────────────────────────────────
function TripCard({ trip, onSelect }) {
  const expenses = storage.getExpenses(trip.id);
  const spent = expenses.reduce((s, e) => s + Number(e.amount), 0);
  const pct = Math.min(100, Math.round((spent / trip.budget) * 100));
  const remaining = trip.budget - spent;

  return (
    <div
      onClick={onSelect}
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "1.5rem",
        boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
        border: "1px solid #f0f4ff",
        cursor: "pointer",
        transition: "all 0.25s",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(37,99,235,0.18)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.07)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{
        position: "absolute", top: 0, right: 0, width: "80px", height: "80px",
        background: "linear-gradient(135deg, #dbeafe, #eff6ff)",
        borderRadius: "0 16px 0 100%",
      }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
        <div>
          <div style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>Destination</div>
          <div style={{ fontSize: "1.25rem", fontWeight: "700", color: "#1e3a5f", fontFamily: "'Georgia', serif" }}>{trip.destination}</div>
        </div>
        <span style={{
          background: "#dbeafe", color: "#1d4ed8",
          padding: "4px 12px", borderRadius: "20px", fontSize: "0.75rem", fontWeight: "600",
        }}>✈️ Trip</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "1rem" }}>
        <Stat label="Budget" value={`$${Number(trip.budget).toLocaleString()}`} color="#1d4ed8" />
        <Stat label="Remaining" value={`$${remaining.toLocaleString()}`} color={remaining < 0 ? "#dc2626" : "#16a34a"} />
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", fontSize: "0.8rem", color: "#64748b" }}>
          <span>Budget used</span><span style={{ fontWeight: "700", color: pct > 90 ? "#dc2626" : "#1d4ed8" }}>{pct}%</span>
        </div>
        <div style={{ height: "6px", background: "#f1f5f9", borderRadius: "999px", overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${pct}%`,
            background: pct > 90 ? "linear-gradient(90deg,#f97316,#dc2626)" : "linear-gradient(90deg,#2563eb,#60a5fa)",
            borderRadius: "999px", transition: "width 0.5s ease",
          }} />
        </div>
      </div>

      <div style={{ marginTop: "1rem", fontSize: "0.8rem", color: "#94a3b8", textAlign: "right" }}>
        Added {new Date(trip.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={{ background: "#f8faff", padding: "10px 14px", borderRadius: "10px" }}>
      <div style={{ fontSize: "0.7rem", color: "#94a3b8", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
      <div style={{ fontSize: "1.1rem", fontWeight: "700", color }}>{value}</div>
    </div>
  );
}

// ─── Dashboard ───────────────────────────────────────────────────────────────
function Dashboard({ setPage, setSelectedTrip }) {
  const trips = storage.getTrips();
  const totalBudget = trips.reduce((s, t) => s + Number(t.budget), 0);
  const allExpenses = trips.flatMap(t => storage.getExpenses(t.id));
  const totalSpent = allExpenses.reduce((s, e) => s + Number(e.amount), 0);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* Welcome */}
      <div style={{
        background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 60%, #60a5fa 100%)",
        borderRadius: "24px",
        padding: "2.5rem 3rem",
        marginBottom: "2rem",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-40px", right: "-40px",
          width: "220px", height: "220px",
          background: "rgba(255,255,255,0.07)",
          borderRadius: "50%",
        }} />
        <div style={{
          position: "absolute", bottom: "-60px", right: "100px",
          width: "160px", height: "160px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "50%",
        }} />
        <div style={{ position: "relative" }}>
          <p style={{ color: "#bfdbfe", fontSize: "0.9rem", fontWeight: "600", marginBottom: "8px", letterSpacing: "0.05em" }}>GOOD DAY, TRAVELER 🌍</p>
          <h1 style={{ color: "#fff", fontSize: "2rem", fontFamily: "'Georgia', serif", fontWeight: "700", margin: "0 0 8px", lineHeight: 1.2 }}>
            Where are you headed next?
          </h1>
          <p style={{ color: "#bfdbfe", margin: "0 0 1.5rem", maxWidth: "480px", lineHeight: 1.6 }}>
            Plan your journeys, track your budget, and build unforgettable itineraries.
          </p>
          <button onClick={() => setPage("add")} style={btnStyle}>
            + Plan a New Trip
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { label: "Total Trips", value: trips.length, icon: "🗺️", color: "#dbeafe", text: "#1d4ed8" },
          { label: "Total Budget", value: `$${totalBudget.toLocaleString()}`, icon: "💰", color: "#dcfce7", text: "#16a34a" },
          { label: "Total Spent", value: `$${totalSpent.toLocaleString()}`, icon: "🧾", color: "#fef9c3", text: "#ca8a04" },
        ].map(s => (
          <div key={s.label} style={{
            background: "#fff", borderRadius: "16px", padding: "1.5rem",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0f4ff",
            display: "flex", alignItems: "center", gap: "1rem",
          }}>
            <div style={{
              width: "52px", height: "52px", borderRadius: "14px",
              background: s.color, display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "1.5rem", flexShrink: 0,
            }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
              <div style={{ fontSize: "1.5rem", fontWeight: "800", color: s.text }}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Explore */}
      <Section title="✨ Explore Destinations">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
          {destinations.map(d => (
            <div key={d.name} style={{
              borderRadius: "16px", overflow: "hidden",
              boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
              position: "relative", height: "180px", cursor: "pointer",
            }}
              onMouseEnter={e => { e.currentTarget.querySelector(".overlay").style.opacity = "1"; }}
              onMouseLeave={e => { e.currentTarget.querySelector(".overlay").style.opacity = "0"; }}
            >
              <img src={d.img} alt={d.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                padding: "1rem",
                background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
              }}>
                <div style={{ color: "#fff", fontWeight: "700", fontSize: "1rem", fontFamily: "'Georgia', serif" }}>{d.name}</div>
                <div style={{ color: "#cbd5e1", fontSize: "0.78rem" }}>{d.country} · <span style={{ background: "rgba(255,255,255,0.2)", padding: "1px 8px", borderRadius: "20px" }}>{d.tag}</span></div>
              </div>
              <div className="overlay" style={{
                position: "absolute", inset: 0,
                background: "rgba(37,99,235,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                opacity: 0, transition: "opacity 0.25s",
              }}>
                <span style={{
                  background: "#fff", color: "#1d4ed8",
                  padding: "8px 20px", borderRadius: "20px", fontWeight: "700", fontSize: "0.85rem",
                }}>Explore →</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Trips */}
      <Section title="🧳 Your Trips">
        {trips.length === 0 ? (
          <div style={{
            textAlign: "center", padding: "3rem",
            background: "#f8faff", borderRadius: "16px",
            border: "2px dashed #bfdbfe",
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🗺️</div>
            <p style={{ color: "#64748b", marginBottom: "1.5rem", fontSize: "1rem" }}>No trips yet. Start planning your next adventure!</p>
            <button onClick={() => setPage("add")} style={btnStyle}>+ Add Your First Trip</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1rem" }}>
            {trips.map(trip => (
              <TripCard key={trip.id} trip={trip} onSelect={() => { setSelectedTrip(trip); setPage("details"); }} />
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: "2rem" }}>
      <h2 style={{
        fontFamily: "'Georgia', serif", fontWeight: "700", fontSize: "1.3rem",
        color: "#1e3a5f", marginBottom: "1rem",
        paddingBottom: "10px", borderBottom: "2px solid #eff6ff",
      }}>{title}</h2>
      {children}
    </div>
  );
}

// ─── AddTrip ─────────────────────────────────────────────────────────────────
function AddTrip({ setPage }) {
  const [form, setForm] = useState({ destination: "", budget: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = () => {
    if (!form.destination.trim() || !form.budget) { setError("Please fill in all fields."); return; }
    if (isNaN(form.budget) || Number(form.budget) <= 0) { setError("Budget must be a positive number."); return; }
    setSaving(true);
    setTimeout(() => {
      const trips = storage.getTrips();
      trips.push({ id: Date.now().toString(), destination: form.destination.trim(), budget: Number(form.budget), createdAt: new Date().toISOString() });
      storage.saveTrips(trips);
      setPage("dashboard");
    }, 600);
  };

  return (
    <PageWrap>
      <div style={{ maxWidth: "540px", margin: "0 auto" }}>
        <BackBtn onClick={() => setPage("dashboard")} />
        <div style={{ background: "#fff", borderRadius: "24px", padding: "2.5rem", boxShadow: "0 4px 32px rgba(37,99,235,0.1)", border: "1px solid #eff6ff" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div style={{ fontSize: "3rem", marginBottom: "12px" }}>✈️</div>
            <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "1.8rem", color: "#1e3a5f", margin: "0 0 8px" }}>Plan a New Trip</h1>
            <p style={{ color: "#94a3b8", margin: 0 }}>Fill in the details to start your journey</p>
          </div>

          {error && <div style={{ background: "#fef2f2", color: "#dc2626", padding: "12px 16px", borderRadius: "10px", marginBottom: "1rem", fontSize: "0.875rem", border: "1px solid #fecaca" }}>{error}</div>}

          <label style={labelStyle}>🌍 Destination</label>
          <input name="destination" value={form.destination} onChange={handle} placeholder="e.g. Bali, Indonesia" style={inputStyle} />

          <label style={{ ...labelStyle, marginTop: "1rem" }}>💰 Total Budget (USD)</label>
          <input name="budget" type="number" value={form.budget} onChange={handle} placeholder="e.g. 2500" style={inputStyle} />

          <button onClick={submit} disabled={saving} style={{ ...btnStyle, width: "100%", padding: "14px", fontSize: "1rem", marginTop: "1.5rem", opacity: saving ? 0.7 : 1 }}>
            {saving ? "✓ Saving..." : "Save Trip →"}
          </button>
        </div>
      </div>
    </PageWrap>
  );
}

// ─── TripDetails ──────────────────────────────────────────────────────────────
function TripDetails({ trip, setPage }) {
  const expenses = storage.getExpenses(trip.id);
  const itinerary = storage.getItinerary(trip.id);
  const spent = expenses.reduce((s, e) => s + Number(e.amount), 0);
  const remaining = trip.budget - spent;

  return (
    <PageWrap>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <BackBtn onClick={() => setPage("dashboard")} />

        <div style={{
          background: "linear-gradient(135deg, #1e3a5f, #2563eb)",
          borderRadius: "24px", padding: "2.5rem", marginBottom: "1.5rem",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: "-30px", right: "-30px", width: "160px", height: "160px", background: "rgba(255,255,255,0.06)", borderRadius: "50%" }} />
          <p style={{ color: "#bfdbfe", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.1em", margin: "0 0 6px" }}>DESTINATION</p>
          <h1 style={{ color: "#fff", fontFamily: "'Georgia', serif", fontSize: "2.2rem", margin: "0 0 1.5rem" }}>{trip.destination}</h1>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
            {[
              { label: "Budget", value: `$${Number(trip.budget).toLocaleString()}`, icon: "💰" },
              { label: "Spent", value: `$${spent.toLocaleString()}`, icon: "🧾" },
              { label: "Remaining", value: `$${remaining.toLocaleString()}`, icon: remaining < 0 ? "⚠️" : "✅" },
            ].map(s => (
              <div key={s.label} style={{ background: "rgba(255,255,255,0.12)", borderRadius: "14px", padding: "14px", backdropFilter: "blur(4px)" }}>
                <div style={{ fontSize: "1.2rem", marginBottom: "4px" }}>{s.icon}</div>
                <div style={{ color: "#bfdbfe", fontSize: "0.72rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
                <div style={{ color: "#fff", fontSize: "1.2rem", fontWeight: "800" }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
          <ActionCard icon="🗓️" title="Itinerary" desc={`${itinerary.length} activities planned`} color="#dbeafe" text="#1d4ed8" onClick={() => setPage("itinerary")} />
          <ActionCard icon="💳" title="Budget" desc={`${expenses.length} expenses logged`} color="#dcfce7" text="#16a34a" onClick={() => setPage("budget")} />
        </div>

        <div style={{ background: "#fff", borderRadius: "16px", padding: "1.5rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0f4ff" }}>
          <p style={{ color: "#94a3b8", fontSize: "0.78rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", margin: "0 0 6px" }}>Added On</p>
          <p style={{ color: "#1e3a5f", fontWeight: "600", margin: 0 }}>{new Date(trip.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
        </div>
      </div>
    </PageWrap>
  );
}

function ActionCard({ icon, title, desc, color, text, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: "#fff", borderRadius: "16px", padding: "1.5rem",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0f4ff",
      cursor: "pointer", transition: "all 0.25s",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(37,99,235,0.15)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)"; }}
    >
      <div style={{ width: "48px", height: "48px", background: color, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", marginBottom: "12px" }}>{icon}</div>
      <div style={{ fontWeight: "700", color: "#1e3a5f", fontSize: "1rem", marginBottom: "4px" }}>{title}</div>
      <div style={{ color: "#94a3b8", fontSize: "0.82rem" }}>{desc}</div>
      <div style={{ marginTop: "12px", color: text, fontSize: "0.85rem", fontWeight: "600" }}>Open →</div>
    </div>
  );
}

// ─── Itinerary ────────────────────────────────────────────────────────────────
function Itinerary({ trip, setPage }) {
  const [items, setItems] = useState(() => storage.getItinerary(trip.id));
  const [form, setForm] = useState({ day: "", task: "" });

  const add = () => {
    if (!form.day.trim() || !form.task.trim()) return;
    const updated = [...items, { id: Date.now().toString(), ...form, done: false }];
    setItems(updated);
    storage.saveItinerary(trip.id, updated);
    setForm({ day: "", task: "" });
  };

  const toggle = (id) => {
    const updated = items.map(i => i.id === id ? { ...i, done: !i.done } : i);
    setItems(updated);
    storage.saveItinerary(trip.id, updated);
  };

  const remove = (id) => {
    const updated = items.filter(i => i.id !== id);
    setItems(updated);
    storage.saveItinerary(trip.id, updated);
  };

  const days = [...new Set(items.map(i => i.day))].sort();

  return (
    <PageWrap>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <BackBtn onClick={() => setPage("details")} />
        <PageHeader icon="🗓️" title="Itinerary" sub={trip.destination} />

        <div style={{ background: "#fff", borderRadius: "16px", padding: "1.5rem", marginBottom: "1.5rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0f4ff" }}>
          <h3 style={{ margin: "0 0 1rem", color: "#1e3a5f", fontWeight: "700" }}>Add Activity</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr auto", gap: "10px", alignItems: "end" }}>
            <div>
              <label style={labelStyle}>Day</label>
              <input value={form.day} onChange={e => setForm(f => ({ ...f, day: e.target.value }))} placeholder="Day 1" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Activity</label>
              <input value={form.task} onChange={e => setForm(f => ({ ...f, task: e.target.value }))} placeholder="Visit Colosseum" style={inputStyle}
                onKeyDown={e => e.key === "Enter" && add()} />
            </div>
            <button onClick={add} style={{ ...btnStyle, height: "44px", whiteSpace: "nowrap" }}>+ Add</button>
          </div>
        </div>

        {days.length === 0 ? (
          <EmptyState icon="🗓️" text="No activities yet. Start building your itinerary!" />
        ) : (
          days.map(day => (
            <div key={day} style={{ marginBottom: "1.2rem" }}>
              <h3 style={{ color: "#1d4ed8", fontWeight: "700", margin: "0 0 8px", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ background: "#dbeafe", padding: "4px 12px", borderRadius: "20px", fontSize: "0.85rem" }}>{day}</span>
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {items.filter(i => i.day === day).map(item => (
                  <div key={item.id} style={{
                    background: "#fff", borderRadius: "12px", padding: "14px 16px",
                    boxShadow: "0 1px 6px rgba(0,0,0,0.05)", border: "1px solid #f0f4ff",
                    display: "flex", alignItems: "center", gap: "12px",
                    opacity: item.done ? 0.6 : 1, transition: "opacity 0.2s",
                  }}>
                    <input type="checkbox" checked={item.done} onChange={() => toggle(item.id)}
                      style={{ width: "18px", height: "18px", cursor: "pointer", accentColor: "#2563eb" }} />
                    <span style={{
                      flex: 1, color: "#334155",
                      textDecoration: item.done ? "line-through" : "none",
                      fontWeight: "500",
                    }}>{item.task}</span>
                    <button onClick={() => remove(item.id)} style={{
                      background: "none", border: "none", cursor: "pointer",
                      color: "#cbd5e1", fontSize: "1.1rem", padding: "0",
                      lineHeight: 1, transition: "color 0.2s",
                    }}
                      onMouseEnter={e => e.target.style.color = "#dc2626"}
                      onMouseLeave={e => e.target.style.color = "#cbd5e1"}
                    >✕</button>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </PageWrap>
  );
}

// ─── Budget ───────────────────────────────────────────────────────────────────
function Budget({ trip, setPage }) {
  const [expenses, setExpenses] = useState(() => storage.getExpenses(trip.id));
  const [form, setForm] = useState({ label: "", amount: "", category: "Food" });

  const categories = ["Food", "Transport", "Accommodation", "Activities", "Shopping", "Other"];
  const catColors = { Food: "#fef9c3", Transport: "#dbeafe", Accommodation: "#dcfce7", Activities: "#fce7f3", Shopping: "#ede9fe", Other: "#f1f5f9" };
  const catIcons = { Food: "🍽️", Transport: "🚌", Accommodation: "🏨", Activities: "🎯", Shopping: "🛍️", Other: "📦" };

  const add = () => {
    if (!form.label.trim() || !form.amount || isNaN(form.amount)) return;
    const updated = [...expenses, { id: Date.now().toString(), ...form, amount: Number(form.amount), date: new Date().toLocaleDateString() }];
    setExpenses(updated);
    storage.saveExpenses(trip.id, updated);
    setForm({ label: "", amount: "", category: "Food" });
  };

  const remove = (id) => {
    const updated = expenses.filter(e => e.id !== id);
    setExpenses(updated);
    storage.saveExpenses(trip.id, updated);
  };

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = trip.budget - total;
  const pct = Math.min(100, Math.round((total / trip.budget) * 100));

  return (
    <PageWrap>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <BackBtn onClick={() => setPage("details")} />
        <PageHeader icon="💳" title="Budget Tracker" sub={trip.destination} />

        {/* Summary */}
        <div style={{
          background: "linear-gradient(135deg, #1e3a5f, #2563eb)",
          borderRadius: "20px", padding: "1.5rem", marginBottom: "1.5rem",
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px", marginBottom: "1rem" }}>
            {[
              { l: "Budget", v: `$${Number(trip.budget).toLocaleString()}` },
              { l: "Spent", v: `$${total.toLocaleString()}` },
              { l: "Remaining", v: `$${remaining.toLocaleString()}` },
            ].map(s => (
              <div key={s.l} style={{ background: "rgba(255,255,255,0.12)", borderRadius: "12px", padding: "12px", textAlign: "center" }}>
                <div style={{ color: "#bfdbfe", fontSize: "0.72rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.l}</div>
                <div style={{ color: "#fff", fontSize: "1.2rem", fontWeight: "800" }}>{s.v}</div>
              </div>
            ))}
          </div>
          <div style={{ height: "8px", background: "rgba(255,255,255,0.2)", borderRadius: "999px", overflow: "hidden" }}>
            <div style={{
              height: "100%", width: `${pct}%`,
              background: pct > 90 ? "linear-gradient(90deg,#f97316,#dc2626)" : "linear-gradient(90deg,#60a5fa,#a5f3fc)",
              borderRadius: "999px", transition: "width 0.5s",
            }} />
          </div>
          <div style={{ color: "#bfdbfe", fontSize: "0.8rem", marginTop: "6px", textAlign: "right" }}>{pct}% used</div>
        </div>

        {/* Add Expense */}
        <div style={{ background: "#fff", borderRadius: "16px", padding: "1.5rem", marginBottom: "1.5rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0f4ff" }}>
          <h3 style={{ margin: "0 0 1rem", color: "#1e3a5f", fontWeight: "700" }}>Add Expense</h3>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr auto", gap: "10px", alignItems: "end" }}>
            <div>
              <label style={labelStyle}>Description</label>
              <input value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} placeholder="e.g. Dinner" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Amount ($)</label>
              <input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="0" style={inputStyle}
                onKeyDown={e => e.key === "Enter" && add()} />
            </div>
            <div>
              <label style={labelStyle}>Category</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} style={{ ...inputStyle, cursor: "pointer" }}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <button onClick={add} style={{ ...btnStyle, height: "44px" }}>+ Add</button>
          </div>
        </div>

        {/* Expense List */}
        {expenses.length === 0 ? (
          <EmptyState icon="🧾" text="No expenses yet. Start tracking your spending!" />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {expenses.map(e => (
              <div key={e.id} style={{
                background: "#fff", borderRadius: "12px", padding: "14px 16px",
                boxShadow: "0 1px 6px rgba(0,0,0,0.05)", border: "1px solid #f0f4ff",
                display: "flex", alignItems: "center", gap: "12px",
              }}>
                <div style={{
                  width: "40px", height: "40px", borderRadius: "10px",
                  background: catColors[e.category] || "#f1f5f9",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.2rem", flexShrink: 0,
                }}>{catIcons[e.category] || "📦"}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: "600", color: "#334155" }}>{e.label}</div>
                  <div style={{ fontSize: "0.78rem", color: "#94a3b8" }}>{e.category} · {e.date}</div>
                </div>
                <div style={{ fontWeight: "700", fontSize: "1rem", color: "#1d4ed8" }}>${e.amount.toLocaleString()}</div>
                <button onClick={() => remove(e.id)} style={{
                  background: "none", border: "none", cursor: "pointer",
                  color: "#cbd5e1", fontSize: "1.1rem", padding: "0", lineHeight: 1, transition: "color 0.2s",
                }}
                  onMouseEnter={e => e.target.style.color = "#dc2626"}
                  onMouseLeave={e => e.target.style.color = "#cbd5e1"}
                >✕</button>
              </div>
            ))}

            <div style={{
              background: "#f8faff", borderRadius: "12px", padding: "14px 16px",
              border: "2px solid #dbeafe", display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ fontWeight: "700", color: "#1e3a5f" }}>Total Expenses</span>
              <span style={{ fontWeight: "800", fontSize: "1.2rem", color: "#1d4ed8" }}>${total.toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>
    </PageWrap>
  );
}

// ─── Shared Components ────────────────────────────────────────────────────────
function PageWrap({ children }) {
  return <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>{children}</div>;
}

function BackBtn({ onClick }) {
  return (
    <button onClick={onClick} style={{
      background: "#f8faff", border: "1px solid #dbeafe", color: "#1d4ed8",
      padding: "8px 16px", borderRadius: "10px", cursor: "pointer",
      fontWeight: "600", fontSize: "0.85rem", marginBottom: "1.5rem",
      transition: "all 0.2s", fontFamily: "inherit",
    }}
      onMouseEnter={e => { e.target.style.background = "#dbeafe"; }}
      onMouseLeave={e => { e.target.style.background = "#f8faff"; }}
    >← Back</button>
  );
}

function PageHeader({ icon, title, sub }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "1.8rem", color: "#1e3a5f", margin: "0 0 4px" }}>{icon} {title}</h1>
      <p style={{ color: "#2563eb", fontWeight: "600", margin: 0 }}>{sub}</p>
    </div>
  );
}

function EmptyState({ icon, text }) {
  return (
    <div style={{
      textAlign: "center", padding: "3rem",
      background: "#f8faff", borderRadius: "16px",
      border: "2px dashed #bfdbfe",
    }}>
      <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>{icon}</div>
      <p style={{ color: "#64748b", margin: 0 }}>{text}</p>
    </div>
  );
}

// ─── Shared Styles ────────────────────────────────────────────────────────────
const btnStyle = {
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "#fff",
  border: "none",
  padding: "10px 24px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "700",
  fontSize: "0.9rem",
  fontFamily: "inherit",
  transition: "all 0.2s",
  boxShadow: "0 4px 14px rgba(37,99,235,0.35)",
};

const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  border: "1.5px solid #e2e8f0",
  borderRadius: "10px",
  fontSize: "0.9rem",
  fontFamily: "inherit",
  color: "#334155",
  background: "#f8faff",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.2s",
};

const labelStyle = {
  display: "block",
  fontSize: "0.78rem",
  fontWeight: "600",
  color: "#64748b",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  marginBottom: "6px",
};

// ─── App Router ───────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedTrip, setSelectedTrip] = useState(null);

  const navigate = (p) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setPage(p);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f6ff", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <Navbar page={page} setPage={navigate} selectedTrip={selectedTrip} />
      {page === "dashboard" && <Dashboard setPage={navigate} setSelectedTrip={setSelectedTrip} />}
      {page === "add" && <AddTrip setPage={navigate} />}
      {page === "details" && selectedTrip && <TripDetails trip={selectedTrip} setPage={navigate} />}
      {page === "itinerary" && selectedTrip && <Itinerary trip={selectedTrip} setPage={navigate} />}
      {page === "budget" && selectedTrip && <Budget trip={selectedTrip} setPage={navigate} />}
    </div>
  );
}
