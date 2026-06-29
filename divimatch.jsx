import { useState, useEffect, useRef } from "react";

// ─── STYLES ────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { font-family: 'Nunito', sans-serif; background: #f0f4ff; color: #1e1e2e; }

  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* NAV */
  .nav {
    background: linear-gradient(135deg, #6c63ff 0%, #48c6ef 100%);
    padding: 12px 24px;
    display: flex; align-items: center; justify-content: space-between;
    box-shadow: 0 4px 20px rgba(108,99,255,0.3);
    position: sticky; top: 0; z-index: 100;
  }
  .nav-logo {
    font-family: 'Fredoka One', cursive;
    font-size: 1.8rem; color: #fff;
    display: flex; align-items: center; gap: 8px; cursor: pointer;
  }
  .nav-logo span { font-size: 1.5rem; }
  .nav-links { display: flex; gap: 12px; align-items: center; }
  .nav-btn {
    background: rgba(255,255,255,0.2); color: #fff;
    border: 2px solid rgba(255,255,255,0.5);
    border-radius: 20px; padding: 6px 18px;
    font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 0.9rem;
    cursor: pointer; transition: all 0.2s;
  }
  .nav-btn:hover { background: rgba(255,255,255,0.35); }
  .nav-btn.primary { background: #fff; color: #6c63ff; border-color: #fff; }
  .nav-btn.primary:hover { background: #f0eeff; }

  /* HOME */
  .home-hero {
    background: linear-gradient(160deg, #6c63ff 0%, #48c6ef 100%);
    color: #fff; padding: 80px 24px 60px;
    text-align: center;
    clip-path: ellipse(100% 100% at 50% 0%);
    padding-bottom: 100px;
  }
  .home-hero h1 {
    font-family: 'Fredoka One', cursive;
    font-size: clamp(2.5rem, 6vw, 4rem);
    margin-bottom: 16px;
    text-shadow: 0 2px 8px rgba(0,0,0,0.2);
  }
  .home-hero p {
    font-size: 1.15rem; opacity: 0.92; max-width: 560px;
    margin: 0 auto 32px; line-height: 1.6;
  }
  .hero-cta {
    background: #fff; color: #6c63ff;
    border: none; border-radius: 50px;
    padding: 14px 40px;
    font-family: 'Fredoka One', cursive; font-size: 1.2rem;
    cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .hero-cta:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.2); }

  .chapters-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px; padding: 60px 24px; max-width: 900px; margin: -60px auto 0;
  }
  .chapter-card {
    background: #fff; border-radius: 24px;
    box-shadow: 0 8px 32px rgba(108,99,255,0.12);
    padding: 32px 28px; cursor: pointer;
    transition: transform 0.25s, box-shadow 0.25s;
    border: 3px solid transparent;
    position: relative; overflow: hidden;
  }
  .chapter-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 6px;
  }
  .chapter-card.ch1::before { background: linear-gradient(90deg, #6c63ff, #a78bfa); }
  .chapter-card.ch2::before { background: linear-gradient(90deg, #f093fb, #f5576c); }
  .chapter-card:hover { transform: translateY(-6px); box-shadow: 0 16px 48px rgba(108,99,255,0.2); }
  .chapter-card .ch-icon { font-size: 3rem; margin-bottom: 16px; }
  .chapter-card h3 {
    font-family: 'Fredoka One', cursive; font-size: 1.5rem;
    color: #1e1e2e; margin-bottom: 8px;
  }
  .chapter-card p { color: #666; line-height: 1.5; font-size: 0.95rem; }
  .ch-tag {
    display: inline-block; margin-top: 16px;
    background: #f0eeff; color: #6c63ff;
    border-radius: 12px; padding: 4px 14px;
    font-size: 0.8rem; font-weight: 800;
  }
  .ch-tag.pink { background: #ffeef5; color: #f5576c; }

  .features {
    padding: 20px 24px 60px;
    display: flex; flex-wrap: wrap; justify-content: center; gap: 20px;
    max-width: 900px; margin: 0 auto;
  }
  .feature-chip {
    background: #fff; border-radius: 16px;
    padding: 16px 24px; display: flex; align-items: center; gap: 12px;
    box-shadow: 0 4px 16px rgba(0,0,0,0.06);
    font-weight: 700; color: #444;
  }
  .feature-chip span { font-size: 1.5rem; }

  /* AUTH PAGES */
  .auth-page {
    flex: 1; display: flex; align-items: center; justify-content: center;
    padding: 40px 24px;
    background: linear-gradient(135deg, #f0f4ff 0%, #fce4ff 100%);
  }
  .auth-card {
    background: #fff; border-radius: 28px;
    box-shadow: 0 12px 48px rgba(108,99,255,0.15);
    padding: 40px 36px; width: 100%; max-width: 420px;
  }
  .auth-card h2 {
    font-family: 'Fredoka One', cursive; font-size: 2rem;
    color: #6c63ff; margin-bottom: 8px;
  }
  .auth-card .subtitle { color: #888; margin-bottom: 28px; font-size: 0.95rem; }
  .field { margin-bottom: 18px; }
  .field label {
    display: block; font-weight: 700; margin-bottom: 6px;
    color: #444; font-size: 0.9rem;
  }
  .field input {
    width: 100%; padding: 12px 16px;
    border: 2px solid #e0e0f0; border-radius: 14px;
    font-family: 'Nunito', sans-serif; font-size: 1rem;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .field input:focus { border-color: #6c63ff; box-shadow: 0 0 0 4px rgba(108,99,255,0.1); }
  .auth-submit {
    width: 100%; padding: 14px;
    background: linear-gradient(135deg, #6c63ff, #48c6ef);
    color: #fff; border: none; border-radius: 16px;
    font-family: 'Fredoka One', cursive; font-size: 1.2rem;
    cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 6px 20px rgba(108,99,255,0.3);
    margin-top: 8px;
  }
  .auth-submit:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(108,99,255,0.4); }
  .auth-link {
    text-align: center; margin-top: 20px; font-size: 0.9rem; color: #666;
  }
  .auth-link a { color: #6c63ff; font-weight: 800; cursor: pointer; text-decoration: none; }
  .auth-link a:hover { text-decoration: underline; }
  .auth-logo { text-align: center; margin-bottom: 20px; }
  .auth-logo .logo-text {
    font-family: 'Fredoka One', cursive; font-size: 2rem;
    background: linear-gradient(135deg, #6c63ff, #48c6ef);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }

  /* CHAPTER PAGES */
  .chapter-page { flex: 1; padding: 32px 24px; max-width: 900px; margin: 0 auto; width: 100%; }
  .chapter-header {
    background: linear-gradient(135deg, #6c63ff, #48c6ef);
    border-radius: 24px; padding: 28px 32px; color: #fff; margin-bottom: 32px;
    position: relative; overflow: hidden;
  }
  .chapter-header.pink { background: linear-gradient(135deg, #f093fb, #f5576c); }
  .chapter-header h1 {
    font-family: 'Fredoka One', cursive; font-size: 2rem; margin-bottom: 8px;
  }
  .chapter-header p { opacity: 0.9; font-size: 1rem; }
  .chapter-header .ch-deco {
    position: absolute; right: 20px; top: 50%; transform: translateY(-50%);
    font-size: 5rem; opacity: 0.25;
  }

  .progress-bar-wrap { margin-bottom: 28px; }
  .progress-label {
    display: flex; justify-content: space-between;
    font-weight: 700; font-size: 0.9rem; color: #555; margin-bottom: 8px;
  }
  .progress-track {
    background: #e0e0f0; border-radius: 99px; height: 14px; overflow: hidden;
  }
  .progress-fill {
    height: 100%; border-radius: 99px;
    background: linear-gradient(90deg, #6c63ff, #48c6ef);
    transition: width 0.6s cubic-bezier(.4,0,.2,1);
  }
  .progress-fill.pink { background: linear-gradient(90deg, #f093fb, #f5576c); }

  /* ACTIVITY CARDS */
  .activity { background: #fff; border-radius: 24px; box-shadow: 0 6px 28px rgba(108,99,255,0.1); padding: 32px; margin-bottom: 28px; }
  .activity h3 { font-family: 'Fredoka One', cursive; font-size: 1.4rem; color: #1e1e2e; margin-bottom: 6px; }
  .activity .act-desc { color: #777; margin-bottom: 24px; font-size: 0.95rem; }

  /* SHARING GROUPS - ch1 activity 1 */
  .sharing-scene { display: flex; flex-direction: column; gap: 20px; }
  .sharing-total {
    text-align: center; font-size: 1.5rem; font-weight: 800; color: #6c63ff;
    background: #f0eeff; border-radius: 16px; padding: 16px;
  }
  .groups-row { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; }
  .group-box {
    background: #f8f8ff; border: 3px solid #e0e0f0; border-radius: 20px;
    padding: 16px 20px; min-width: 120px; text-align: center;
    transition: border-color 0.2s, background 0.2s;
  }
  .group-box.active { border-color: #6c63ff; background: #f0eeff; }
  .group-box .g-label { font-size: 0.8rem; font-weight: 800; color: #888; margin-bottom: 8px; }
  .group-box .emojis { font-size: 1.6rem; line-height: 1.6; }
  .answer-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
  .answer-input {
    border: 3px solid #e0e0f0; border-radius: 14px; padding: 10px 16px;
    font-family: 'Nunito', sans-serif; font-size: 1.2rem; font-weight: 800;
    width: 80px; text-align: center; outline: none;
    transition: border-color 0.2s;
  }
  .answer-input:focus { border-color: #6c63ff; }
  .answer-input.correct { border-color: #22c55e; background: #f0fdf4; }
  .answer-input.wrong { border-color: #ef4444; background: #fef2f2; }
  .check-btn {
    background: linear-gradient(135deg, #6c63ff, #48c6ef);
    color: #fff; border: none; border-radius: 14px;
    padding: 10px 24px;
    font-family: 'Fredoka One', cursive; font-size: 1rem;
    cursor: pointer; transition: transform 0.2s;
  }
  .check-btn:hover { transform: scale(1.05); }
  .check-btn.pink { background: linear-gradient(135deg, #f093fb, #f5576c); }
  .feedback { font-weight: 800; font-size: 1rem; }
  .feedback.ok { color: #22c55e; }
  .feedback.bad { color: #ef4444; }

  /* ARRAY GRID */
  .array-grid { display: flex; flex-direction: column; gap: 4px; margin: 16px 0; }
  .array-row { display: flex; gap: 4px; }
  .array-dot {
    width: 36px; height: 36px; border-radius: 50%; border: 3px solid #d0d0f0;
    display: flex; align-items: center; justify-content: center; font-size: 1.2rem;
    transition: background 0.3s, border-color 0.3s;
  }
  .array-dot.filled { background: #6c63ff; border-color: #6c63ff; }
  .array-dot.pink-filled { background: #f5576c; border-color: #f5576c; }

  /* DRAG AND DROP */
  .dnd-area { display: flex; gap: 24px; flex-wrap: wrap; align-items: flex-start; margin: 16px 0; }
  .dnd-source { display: flex; flex-wrap: wrap; gap: 10px; flex: 1; min-width: 180px; }
  .dnd-item {
    background: #6c63ff; color: #fff; border-radius: 12px;
    padding: 10px 16px; font-weight: 800; cursor: grab;
    user-select: none; transition: transform 0.15s, opacity 0.15s;
    font-size: 1.1rem;
  }
  .dnd-item:active { transform: scale(1.05); }
  .dnd-item.used { opacity: 0.3; cursor: default; }
  .dnd-item.pink-dnd { background: #f5576c; }
  .dnd-targets { display: flex; flex-direction: column; gap: 10px; flex: 1; min-width: 180px; }
  .dnd-target {
    border: 3px dashed #c0c0e0; border-radius: 14px;
    padding: 10px 16px; min-height: 48px; min-width: 120px;
    display: flex; align-items: center; gap: 8px;
    background: #fafaff; transition: border-color 0.2s, background 0.2s;
    font-size: 0.95rem; color: #666;
  }
  .dnd-target.has-item { border-color: #6c63ff; background: #f0eeff; }
  .dnd-target.has-item.pink-tgt { border-color: #f5576c; background: #fff0f3; }
  .dnd-dropped {
    background: #6c63ff; color: #fff; border-radius: 8px;
    padding: 4px 12px; font-weight: 800; font-size: 0.9rem;
    cursor: pointer;
  }
  .dnd-dropped.pink-drop { background: #f5576c; }

  /* NEXT/COMPLETE BTN */
  .next-btn {
    display: block; margin: 16px auto 0;
    background: linear-gradient(135deg, #6c63ff, #48c6ef);
    color: #fff; border: none; border-radius: 16px;
    padding: 12px 36px;
    font-family: 'Fredoka One', cursive; font-size: 1.1rem;
    cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 4px 16px rgba(108,99,255,0.3);
  }
  .next-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(108,99,255,0.4); }
  .next-btn.pink { background: linear-gradient(135deg, #f093fb, #f5576c); box-shadow: 0 4px 16px rgba(245,87,108,0.3); }
  .next-btn:disabled { opacity: 0.5; cursor: default; transform: none; }

  .complete-banner {
    text-align: center; background: linear-gradient(135deg, #22c55e, #16a34a);
    color: #fff; border-radius: 24px; padding: 32px;
    box-shadow: 0 8px 32px rgba(34,197,94,0.3); margin-top: 20px;
  }
  .complete-banner h2 { font-family: 'Fredoka One', cursive; font-size: 2rem; margin-bottom: 8px; }
  .complete-banner p { opacity: 0.9; margin-bottom: 20px; }

  /* STEP SIMULATION */
  .sim-wrap { display: flex; flex-direction: column; gap: 16px; }
  .sim-step {
    background: #f8f8ff; border: 3px solid #e0e0f0; border-radius: 18px;
    padding: 20px 24px; transition: border-color 0.3s, background 0.3s;
  }
  .sim-step.active { border-color: #6c63ff; background: #f0eeff; }
  .sim-step.active.pink { border-color: #f5576c; background: #fff0f3; }
  .sim-step.done { border-color: #22c55e; background: #f0fdf4; }
  .sim-step-label {
    display: flex; align-items: center; gap: 10px;
    font-family: 'Fredoka One', cursive; font-size: 1.1rem; color: #444;
    margin-bottom: 10px;
  }
  .step-num {
    width: 32px; height: 32px; border-radius: 50%; background: #6c63ff; color: #fff;
    display: flex; align-items: center; justify-content: center;
    font-weight: 900; font-size: 0.9rem; flex-shrink: 0;
  }
  .step-num.pink { background: #f5576c; }
  .step-num.done { background: #22c55e; }
  .step-content { color: #555; font-size: 0.95rem; line-height: 1.6; }
  .step-next {
    margin-top: 12px;
    background: #6c63ff; color: #fff; border: none; border-radius: 12px;
    padding: 8px 20px; font-family: 'Fredoka One', cursive; font-size: 0.95rem;
    cursor: pointer;
  }
  .step-next.pink { background: #f5576c; }

  /* TABS */
  .tabs { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; }
  .tab {
    padding: 10px 22px; border-radius: 14px; border: 2px solid #e0e0f0;
    background: #fff; font-family: 'Nunito', sans-serif; font-weight: 800;
    font-size: 0.9rem; color: #888; cursor: pointer; transition: all 0.2s;
  }
  .tab.active { background: #6c63ff; color: #fff; border-color: #6c63ff; }
  .tab.active.pink { background: #f5576c; border-color: #f5576c; }

  /* TOAST */
  .toast {
    position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
    background: #1e1e2e; color: #fff; padding: 14px 28px;
    border-radius: 20px; font-weight: 700; font-size: 0.95rem;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3); z-index: 999;
    animation: slideUp 0.3s ease;
  }
  .toast.green { background: #22c55e; }
  @keyframes slideUp { from { opacity:0; transform: translateX(-50%) translateY(20px); } to { opacity:1; transform: translateX(-50%) translateY(0); } }

  /* RESPONSIVE */
  @media (max-width:600px) {
    .auth-card { padding: 28px 20px; }
    .chapter-page { padding: 20px 16px; }
    .activity { padding: 20px 16px; }
    .dnd-area { flex-direction: column; }
  }
`;

// ─── UTILS ─────────────────────────────────────────────────────────────────
function Toast({ msg, color }) {
  if (!msg) return null;
  return <div className={`toast ${color === "green" ? "green" : ""}`}>{msg}</div>;
}

function useToast() {
  const [toast, setToast] = useState(null);
  const show = (msg, color = "") => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 2200);
  };
  return [toast, show];
}

// ─── NAV ───────────────────────────────────────────────────────────────────
function Nav({ setPage }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => setPage("home")}>
        <span>➗</span> DiviMatch
      </div>
      <div className="nav-links">
        <button className="nav-btn" onClick={() => setPage("chapter1")}>Chapter 1</button>
        <button className="nav-btn primary" onClick={() => setPage("chapter2")}>Chapter 2</button>
      </div>
    </nav>
  );
}

// ─── HOME ──────────────────────────────────────────────────────────────────
function Home({ setPage }) {
  return (
    <div>
      <div className="home-hero">
        <h1>Welcome to DiviMatch! ➗</h1>
        <p>An interactive learning journey for Grade 3 students to master division through engaging visual games and step-by-step simulations.</p>
        <button className="hero-cta" onClick={() => setPage("chapter1")}>
          Start Learning 🚀
        </button>
      </div>
      <div className="chapters-grid">
        <div className="chapter-card ch1" onClick={() => setPage("chapter1")}>
          <div className="ch-icon">🍎</div>
          <h3>Chapter 1: Sharing Equally</h3>
          <p>Learn what division means by sharing objects into equal groups. Use arrays and visual models to understand division facts.</p>
          <span className="ch-tag">4 Activities</span>
        </div>
        <div className="chapter-card ch2" onClick={() => setPage("chapter2")}>
          <div className="ch-icon">⭐</div>
          <h3>Chapter 2: Division Facts</h3>
          <p>Master division facts using multiplication tables. Explore repeated subtraction and number line models.</p>
          <span className="ch-tag pink">4 Activities</span>
        </div>
      </div>
      <div className="features">
        {[["🎮","Interactive Games"],["📊","Visual Arrays"],["🧩","Drag & Drop"],["✅","Instant Feedback"],["📈","Track Progress"]].map(([i,l])=>(
          <div className="feature-chip" key={l}><span>{i}</span>{l}</div>
        ))}
      </div>
    </div>
  );
}

// ─── LOGIN ─────────────────────────────────────────────────────────────────
function Login({ setPage, setUser }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [toast, show] = useToast();
  const submit = () => {
    if (!email || !pass) { show("Please fill in all fields"); return; }
    const name = email.split("@")[0];
    setUser(name.charAt(0).toUpperCase() + name.slice(1));
    setPage("home");
    show("Welcome back! 🎉", "green");
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"><div className="logo-text">➗ DiviMatch</div></div>
        <h2>Welcome back!</h2>
        <p className="subtitle">Log in to continue your learning journey</p>
        <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" /></div>
        <div className="field"><label>Password</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" /></div>
        <div style={{textAlign:"right",marginBottom:16}}>
          <a style={{color:"#6c63ff",fontWeight:700,cursor:"pointer",fontSize:"0.9rem"}} onClick={()=>setPage("forgot")}>Forgot password?</a>
        </div>
        <button className="auth-submit" onClick={submit}>Log In</button>
        <div className="auth-link">Don't have an account? <a onClick={()=>setPage("register")}>Sign up</a></div>
      </div>
      {toast && <Toast msg={toast.msg} color={toast.color} />}
    </div>
  );
}

// ─── REGISTER ──────────────────────────────────────────────────────────────
function Register({ setPage, setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [toast, show] = useToast();
  const submit = () => {
    if (!name || !email || !pass) { show("Please fill in all fields"); return; }
    if (pass.length < 6) { show("Password must be at least 6 characters"); return; }
    setUser(name);
    setPage("home");
    show("Account created! Welcome! 🎉", "green");
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"><div className="logo-text">➗ DiviMatch</div></div>
        <h2>Create account</h2>
        <p className="subtitle">Start your division adventure today!</p>
        <div className="field"><label>Name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" /></div>
        <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" /></div>
        <div className="field"><label>Password</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Min. 6 characters" /></div>
        <button className="auth-submit" onClick={submit}>Create Account</button>
        <div className="auth-link">Already have an account? <a onClick={()=>setPage("login")}>Log in</a></div>
      </div>
      {toast && <Toast msg={toast.msg} color={toast.color} />}
    </div>
  );
}

// ─── FORGOT PASSWORD ───────────────────────────────────────────────────────
function ForgotPassword({ setPage }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"><div className="logo-text">➗ DiviMatch</div></div>
        <h2>Reset Password</h2>
        <p className="subtitle">{sent ? "Check your email for a reset link!" : "Enter your email to receive a reset link"}</p>
        {!sent ? (
          <>
            <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" /></div>
            <button className="auth-submit" onClick={()=>setSent(true)}>Send Reset Link</button>
          </>
        ) : (
          <div style={{textAlign:"center",fontSize:"3rem",margin:"20px 0"}}>📧</div>
        )}
        <div className="auth-link"><a onClick={()=>setPage("login")}>← Back to Login</a></div>
      </div>
    </div>
  );
}

// ─── CHAPTER 1 ─────────────────────────────────────────────────────────────
// Activity 1: Sharing into Groups
function Act1_Sharing() {
  const problems = [
    { total: 12, groups: 3, emoji: "🍎", answer: 4 },
    { total: 15, groups: 5, emoji: "🌟", answer: 3 },
    { total: 8,  groups: 2, emoji: "🐝", answer: 4 },
  ];
  const [idx, setIdx] = useState(0);
  const [val, setVal] = useState("");
  const [status, setStatus] = useState(null);
  const prob = problems[idx];
  const perGroup = Math.floor(prob.total / prob.groups);

  const check = () => {
    if (parseInt(val) === prob.answer) {
      setStatus("correct");
    } else {
      setStatus("wrong");
    }
  };

  const next = () => {
    setIdx(i => (i + 1) % problems.length);
    setVal(""); setStatus(null);
  };

  return (
    <div className="activity">
      <h3>🍎 Sharing into Equal Groups</h3>
      <p className="act-desc">Divide the objects equally among the groups. How many does each group get?</p>
      <div className="sharing-scene">
        <div className="sharing-total">
          {Array.from({length: prob.total}, (_,i) => <span key={i}>{prob.emoji}</span>)} = {prob.total} total
        </div>
        <div className="groups-row">
          {Array.from({length: prob.groups}, (_,g) => (
            <div key={g} className={`group-box ${status === "correct" ? "active" : ""}`}>
              <div className="g-label">Group {g+1}</div>
              <div className="emojis">
                {status === "correct" ? Array.from({length:perGroup},(_,i)=><span key={i}>{prob.emoji}</span>) : "?"}
              </div>
            </div>
          ))}
        </div>
        <div style={{fontWeight:700, color:"#444"}}>
          {prob.total} ÷ {prob.groups} = ?
        </div>
        <div className="answer-row">
          <input className={`answer-input ${status==="correct"?"correct":status==="wrong"?"wrong":""}`}
            type="number" min="0" value={val}
            onChange={e=>{setVal(e.target.value);setStatus(null);}}
            placeholder="?" />
          <button className="check-btn" onClick={check}>Check ✓</button>
          {status && <span className={`feedback ${status==="correct"?"ok":"bad"}`}>{status==="correct"?"🎉 Correct!":"❌ Try again!"}</span>}
        </div>
        {status==="correct" && <button className="next-btn" onClick={next}>Next Problem →</button>}
      </div>
    </div>
  );
}

// Activity 2: Array Model
function Act2_Array() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(4);
  const [highlighted, setHighlighted] = useState(null);
  const total = rows * cols;

  return (
    <div className="activity">
      <h3>📐 Division Arrays</h3>
      <p className="act-desc">Use an array to visualize division. Click a row to see how the array splits!</p>
      <div style={{display:"flex",gap:24,flexWrap:"wrap",alignItems:"center",marginBottom:16}}>
        <div>
          <label style={{fontWeight:700,display:"block",marginBottom:6,color:"#444"}}>Rows (÷ by): </label>
          <input type="range" min={1} max={6} value={rows} onChange={e=>setRows(+e.target.value)} style={{width:120}} />
          <span style={{marginLeft:8,fontWeight:800,color:"#6c63ff"}}>{rows}</span>
        </div>
        <div>
          <label style={{fontWeight:700,display:"block",marginBottom:6,color:"#444"}}>Columns (result): </label>
          <input type="range" min={1} max={8} value={cols} onChange={e=>setCols(+e.target.value)} style={{width:120}} />
          <span style={{marginLeft:8,fontWeight:800,color:"#6c63ff"}}>{cols}</span>
        </div>
      </div>
      <div style={{background:"#f0eeff",borderRadius:16,padding:16,marginBottom:16,fontWeight:800,fontSize:"1.1rem",color:"#6c63ff"}}>
        {total} ÷ {rows} = {cols} &nbsp;|&nbsp; Each row has {cols} items
      </div>
      <div className="array-grid">
        {Array.from({length:rows},(_,r)=>(
          <div key={r} className="array-row" onMouseEnter={()=>setHighlighted(r)} onMouseLeave={()=>setHighlighted(null)}>
            {Array.from({length:cols},(_,c)=>(
              <div key={c} className={`array-dot ${highlighted===r?"filled":""}`}>
                {highlighted===r?"⭐":""}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Activity 3: Step-by-step simulation
function Act3_Steps() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const STEPS = [
    { title: "Identify the Total", content: "We have 20 pencils in total. This is the dividend — the number we're dividing. Write it as: 20 ÷ 4" },
    { title: "Identify the Groups", content: "We want to share equally among 4 friends. 4 is the divisor — the number of groups we're splitting into." },
    { title: "Distribute Equally", content: "Give 1 pencil to each friend, then another, and so on. Keep going until all 20 pencils are given out. 20 ÷ 4 → give 1 each (4 given), then again... 5 times total!" },
    { title: "Count Each Share", content: "Each friend received 5 pencils. So 20 ÷ 4 = 5. The answer (5) is called the quotient!" },
    { title: "Verify!", content: "Check: 5 × 4 = 20 ✓. Division and multiplication are inverse operations — you can always check your division by multiplying the quotient by the divisor!" },
  ];
  return (
    <div className="activity">
      <h3>📖 Step-by-Step: 20 ÷ 4</h3>
      <p className="act-desc">Follow each step to understand how we solve division. Click "Next Step" to continue!</p>
      <div className="sim-wrap">
        {STEPS.map((s,i)=>(
          <div key={i} className={`sim-step ${i<step?"done":i===step?"active":""}`}>
            <div className="sim-step-label">
              <div className={`step-num ${i<step?"done":""}`}>{i<step?"✓":i+1}</div>
              {s.title}
            </div>
            {i <= step && <div className="step-content">{s.content}</div>}
            {i === step && i < STEPS.length-1 && (
              <button className="step-next" onClick={()=>setStep(s=>s+1)}>Next Step →</button>
            )}
            {i === step && i === STEPS.length-1 && (
              <button className="step-next" onClick={()=>setDone(true)}>Complete! 🎉</button>
            )}
          </div>
        ))}
      </div>
      {done && <div style={{textAlign:"center",marginTop:16,fontSize:"1.1rem",fontWeight:800,color:"#22c55e"}}>🎉 Great job! You completed the simulation!</div>}
    </div>
  );
}

// Activity 4: Match division facts
function Act4_Match() {
  const pairs = [
    { q:"12 ÷ 3", a:"4" },
    { q:"18 ÷ 6", a:"3" },
    { q:"20 ÷ 5", a:"4" },  // Note: changed to avoid dup answers
    { q:"16 ÷ 4", a:"4" },
  ];
  const uniquePairs = [
    { q:"12 ÷ 3", a:"4" },
    { q:"18 ÷ 6", a:"3" },
    { q:"21 ÷ 7", a:"3" },
    { q:"25 ÷ 5", a:"5" },
  ];
  const answers = ["4","3","3","5"];
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState({});
  const [drags, setDrags] = useState(["4","3","5","6","2","9"]);
  const [assigned, setAssigned] = useState({0:null,1:null,2:null,3:null});
  const [toast, show] = useToast();

  const handleDrop = (qi, val) => {
    const newA = {...assigned, [qi]: val};
    setAssigned(newA);
  };

  const checkAll = () => {
    const correct = uniquePairs.every((p,i) => assigned[i] === p.a);
    if (correct) show("🎉 All correct! Amazing!", "green");
    else show("Some are wrong, try again!");
  };

  return (
    <div className="activity">
      <h3>🎯 Match Division Facts</h3>
      <p className="act-desc">Drag the correct answer to each division problem!</p>
      <div className="dnd-area">
        <div className="dnd-targets">
          {uniquePairs.map((p,i)=>(
            <div key={i} className={`dnd-target ${assigned[i]?"has-item":""}`}
              onDragOver={e=>e.preventDefault()}
              onDrop={e=>{e.preventDefault();handleDrop(i,e.dataTransfer.getData("text"));}}>
              <span style={{fontWeight:800,color:"#6c63ff",minWidth:80}}>{p.q} =</span>
              {assigned[i]
                ? <span className="dnd-dropped" onClick={()=>setAssigned(a=>({...a,[i]:null}))}>{assigned[i]} ✕</span>
                : <span style={{color:"#aaa",fontSize:"0.85rem"}}>drop here</span>}
            </div>
          ))}
        </div>
        <div className="dnd-source">
          {["2","3","4","5","6","9"].map(v=>(
            <div key={v} className={`dnd-item ${Object.values(assigned).includes(v)?"used":""}`}
              draggable={!Object.values(assigned).includes(v)}
              onDragStart={e=>e.dataTransfer.setData("text",v)}>
              {v}
            </div>
          ))}
        </div>
      </div>
      <button className="check-btn" onClick={checkAll} style={{marginTop:12}}>Check Answers ✓</button>
      {toast && <Toast msg={toast.msg} color={toast.color} />}
    </div>
  );
}

function Chapter1({ setPage }) {
  const [tab, setTab] = useState(0);
  const [completed, setCompleted] = useState({});
  const tabs = ["Sharing Groups","Array Model","Step-by-Step","Match Facts"];
  const progress = Math.round((Object.keys(completed).length / tabs.length) * 100);

  return (
    <div className="chapter-page">
      <div className="chapter-header">
        <div className="ch-deco">🍎</div>
        <h1>Chapter 1: Sharing Equally</h1>
        <p>Learn what division means through visual models and interactive activities</p>
      </div>
      <div className="progress-bar-wrap">
        <div className="progress-label">
          <span>Progress</span><span>{progress}%</span>
        </div>
        <div className="progress-track"><div className="progress-fill" style={{width:`${progress}%`}} /></div>
      </div>
      <div className="tabs">
        {tabs.map((t,i)=>(
          <button key={i} className={`tab ${tab===i?"active":""}`} onClick={()=>{setTab(i);setCompleted(c=>({...c,[i]:true}));}}>
            {completed[i]?"✅ ":""}{t}
          </button>
        ))}
      </div>
      {tab===0 && <Act1_Sharing />}
      {tab===1 && <Act2_Array />}
      {tab===2 && <Act3_Steps />}
      {tab===3 && <Act4_Match />}
      {progress===100 && (
        <div className="complete-banner">
          <h2>🎉 Chapter 1 Complete!</h2>
          <p>Amazing work! You've mastered sharing equally and division models.</p>
          <button className="next-btn" style={{background:"#fff",color:"#22c55e",margin:"0 auto"}} onClick={()=>setPage("chapter2")}>
            Go to Chapter 2 →
          </button>
        </div>
      )}
    </div>
  );
}

// ─── CHAPTER 2 ─────────────────────────────────────────────────────────────
// Activity 1: Division via multiplication
function Ch2_Act1() {
  const problems = [
    { div:"24 ÷ 6", hint:"6 × ? = 24", ans:4 },
    { div:"35 ÷ 7", hint:"7 × ? = 35", ans:5 },
    { div:"42 ÷ 6", hint:"6 × ? = 42", ans:7 },
  ];
  const [idx, setIdx] = useState(0);
  const [val, setVal] = useState("");
  const [status, setStatus] = useState(null);
  const p = problems[idx];
  return (
    <div className="activity">
      <h3>✖️ Use Multiplication to Divide</h3>
      <p className="act-desc">Think of the missing factor! If you know 6 × ? = 24, you know 24 ÷ 6.</p>
      <div style={{background:"#fff0f3",border:"3px solid #f5576c",borderRadius:16,padding:20,marginBottom:20,textAlign:"center"}}>
        <div style={{fontSize:"1.4rem",fontWeight:900,color:"#f5576c",marginBottom:8}}>{p.div} = ?</div>
        <div style={{color:"#888",fontWeight:700}}>Hint: {p.hint}</div>
      </div>
      <div className="answer-row">
        <input className={`answer-input ${status==="correct"?"correct":status==="wrong"?"wrong":""}`}
          type="number" value={val}
          onChange={e=>{setVal(e.target.value);setStatus(null);}}
          placeholder="?" />
        <button className="check-btn pink" onClick={()=>setStatus(parseInt(val)===p.ans?"correct":"wrong")}>Check ✓</button>
        {status && <span className={`feedback ${status==="correct"?"ok":"bad"}`}>{status==="correct"?"🎉 Correct!":"❌ Try again!"}</span>}
      </div>
      {status==="correct" && (
        <button className="next-btn pink" onClick={()=>{setIdx(i=>(i+1)%problems.length);setVal("");setStatus(null);}}>
          Next →
        </button>
      )}
    </div>
  );
}

// Activity 2: Repeated subtraction
function Ch2_Act2() {
  const [dividend, setDividend] = useState(20);
  const [divisor, setDivisor] = useState(4);
  const [steps, setSteps] = useState([]);
  const [done, setDone] = useState(false);

  const reset = (d = dividend, ds = divisor) => { setSteps([]); setDone(false); };

  const subtract = () => {
    const last = steps.length === 0 ? dividend : steps[steps.length-1].remaining;
    if (last <= 0) { setDone(true); return; }
    const rem = last - divisor;
    setSteps(s => [...s, {step: s.length+1, remaining: Math.max(0,rem)}]);
    if (rem <= 0) setDone(true);
  };

  return (
    <div className="activity">
      <h3>🔢 Repeated Subtraction</h3>
      <p className="act-desc">See how division is just repeated subtraction! Keep subtracting the divisor until you reach 0.</p>
      <div style={{display:"flex",gap:20,marginBottom:16,flexWrap:"wrap"}}>
        <div>
          <label style={{fontWeight:700,display:"block",marginBottom:4,color:"#444"}}>Dividend: </label>
          <input type="range" min={4} max={36} step={divisor} value={dividend}
            onChange={e=>{setDividend(+e.target.value);reset(+e.target.value,divisor);}} style={{width:120}} />
          <span style={{marginLeft:8,fontWeight:800,color:"#f5576c"}}>{dividend}</span>
        </div>
        <div>
          <label style={{fontWeight:700,display:"block",marginBottom:4,color:"#444"}}>Divisor: </label>
          <input type="range" min={2} max={9} value={divisor}
            onChange={e=>{setDivisor(+e.target.value);reset(dividend,+e.target.value);}} style={{width:120}} />
          <span style={{marginLeft:8,fontWeight:800,color:"#f5576c"}}>{divisor}</span>
        </div>
        <button className="check-btn pink" onClick={()=>reset()} style={{alignSelf:"flex-end"}}>Reset</button>
      </div>
      <div style={{background:"#fff0f3",borderRadius:14,padding:16,marginBottom:12,fontWeight:800,fontSize:"1.1rem",color:"#f5576c"}}>
        Start: {dividend} &nbsp;|&nbsp; Subtracting {divisor} each time
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
        <div style={{fontWeight:700,color:"#888",fontSize:"0.9rem"}}>Steps:</div>
        {steps.map((s,i)=>(
          <div key={i} style={{background:"#fff0f3",borderRadius:10,padding:"8px 14px",fontWeight:700,color:"#f5576c",fontSize:"0.95rem"}}>
            Step {s.step}: {i===0?dividend:steps[i-1].remaining} − {divisor} = {s.remaining}
          </div>
        ))}
      </div>
      {!done
        ? <button className="check-btn pink" onClick={subtract}>Subtract {divisor} ↓</button>
        : <div style={{fontWeight:800,color:"#22c55e",fontSize:"1.1rem",marginTop:8}}>
            🎉 Done! {dividend} ÷ {divisor} = {steps.length} (subtracted {steps.length} times!)
          </div>}
    </div>
  );
}

// Activity 3: Number line
function Ch2_Act3() {
  const [a, setA] = useState(12);
  const [b, setB] = useState(3);
  const jumps = Math.floor(a / b);
  const width = 500;
  const max = a + b;
  const scale = width / max;

  return (
    <div className="activity">
      <h3>📏 Number Line Division</h3>
      <p className="act-desc">Watch the jumps on the number line! Each jump represents subtracting the divisor.</p>
      <div style={{display:"flex",gap:20,marginBottom:16,flexWrap:"wrap"}}>
        <div><label style={{fontWeight:700,display:"block",marginBottom:4,color:"#444"}}>Total: </label>
          <input type="range" min={4} max={30} step={b} value={a} onChange={e=>setA(+e.target.value)} style={{width:120}} />
          <span style={{marginLeft:8,fontWeight:800,color:"#f5576c"}}>{a}</span></div>
        <div><label style={{fontWeight:700,display:"block",marginBottom:4,color:"#444"}}>Jump by: </label>
          <input type="range" min={1} max={6} value={b} onChange={e=>setB(+e.target.value)} style={{width:120}} />
          <span style={{marginLeft:8,fontWeight:800,color:"#f5576c"}}>{b}</span></div>
      </div>
      <div style={{overflowX:"auto",paddingBottom:8}}>
        <svg width={Math.max(400,a*16+60)} height={100} style={{display:"block"}}>
          {/* line */}
          <line x1={20} y1={70} x2={20+a*16+20} y2={70} stroke="#e0e0f0" strokeWidth={3} />
          {/* ticks & labels */}
          {Array.from({length:a+1},(_,i)=>(
            <g key={i}>
              <line x1={20+i*16} y1={65} x2={20+i*16} y2={75} stroke="#aaa" strokeWidth={2}/>
              {i%b===0&&<text x={20+i*16} y={90} textAnchor="middle" fontSize={11} fill="#888">{i}</text>}
            </g>
          ))}
          {/* jumps */}
          {Array.from({length:jumps},(_,j)=>{
            const x1 = 20+(a-j*b)*16;
            const x2 = 20+(a-(j+1)*b)*16;
            const mid = (x1+x2)/2;
            const colors = ["#f5576c","#f093fb","#ff9a56","#48c6ef","#6c63ff"];
            const col = colors[j%colors.length];
            return (
              <g key={j}>
                <path d={`M${x1},68 Q${mid},40 ${x2},68`} fill="none" stroke={col} strokeWidth={2.5} />
                <polygon points={`${x2},68 ${x2+6},58 ${x2-6},58`} fill={col} />
                <text x={mid} y={35} textAnchor="middle" fontSize={10} fill={col} fontWeight="bold">−{b}</text>
              </g>
            );
          })}
          {/* start dot */}
          <circle cx={20+a*16} cy={70} r={7} fill="#f5576c"/>
          <circle cx={20} cy={70} r={7} fill="#22c55e"/>
        </svg>
      </div>
      <div style={{fontWeight:800,color:"#f5576c",fontSize:"1.1rem",marginTop:8}}>
        {a} ÷ {b} = {jumps} jumps
      </div>
    </div>
  );
}

// Activity 4: Quiz
function Ch2_Act4() {
  const questions = [
    { q:"32 ÷ 8 = ?", opts:["3","4","5","6"], ans:1 },
    { q:"45 ÷ 9 = ?", opts:["4","5","6","7"], ans:1 },
    { q:"36 ÷ 6 = ?", opts:["5","6","7","8"], ans:1 },
    { q:"28 ÷ 4 = ?", opts:["6","7","8","9"], ans:1 },
  ];
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const choose = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === questions[qi].ans) setScore(s=>s+1);
    setTimeout(()=>{
      if (qi < questions.length-1) { setQi(q=>q+1); setPicked(null); }
      else setFinished(true);
    }, 1200);
  };

  if (finished) return (
    <div className="activity" style={{textAlign:"center"}}>
      <h3>📝 Quiz Complete!</h3>
      <div style={{fontSize:"4rem",margin:"20px 0"}}>{score >= 3 ? "🏆" : "💪"}</div>
      <div style={{fontSize:"1.5rem",fontWeight:800,color:"#f5576c",marginBottom:8}}>
        {score} / {questions.length}
      </div>
      <p style={{color:"#666",marginBottom:20}}>{score===questions.length?"Perfect score! You're a division champion!":"Good effort! Keep practising!"}</p>
      <button className="check-btn pink" onClick={()=>{setQi(0);setPicked(null);setScore(0);setFinished(false);}}>Try Again</button>
    </div>
  );

  const q = questions[qi];
  return (
    <div className="activity">
      <h3>📝 Division Quiz</h3>
      <p className="act-desc">Question {qi+1} of {questions.length}</p>
      <div style={{fontSize:"2rem",fontWeight:900,color:"#f5576c",textAlign:"center",margin:"20px 0"}}>{q.q}</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        {q.opts.map((o,i)=>(
          <button key={i}
            onClick={()=>choose(i)}
            style={{
              padding:"16px",borderRadius:16,border:"3px solid",
              fontFamily:"'Fredoka One',cursive",fontSize:"1.3rem",cursor:"pointer",
              borderColor: picked===null?"#e0e0f0": i===q.ans?"#22c55e": i===picked?"#ef4444":"#e0e0f0",
              background: picked===null?"#fff": i===q.ans?"#f0fdf4": i===picked?"#fef2f2":"#fff",
              color: picked===null?"#444": i===q.ans?"#22c55e": i===picked?"#ef4444":"#444",
              transition:"all 0.2s"
            }}>
            {o}
          </button>
        ))}
      </div>
      <div style={{marginTop:16,background:"#f0f0f8",borderRadius:10,padding:"8px 14px",fontWeight:700,color:"#888",fontSize:"0.9rem"}}>
        Score: {score}/{qi} {score>0?"🌟".repeat(score):""}
      </div>
    </div>
  );
}

function Chapter2({ setPage }) {
  const [tab, setTab] = useState(0);
  const [completed, setCompleted] = useState({});
  const tabs = ["Multiply to Divide","Repeated Subtraction","Number Line","Quiz"];
  const progress = Math.round((Object.keys(completed).length / tabs.length) * 100);

  return (
    <div className="chapter-page">
      <div className="chapter-header pink">
        <div className="ch-deco">⭐</div>
        <h1>Chapter 2: Division Facts</h1>
        <p>Master division facts using multiplication and multiple strategies</p>
      </div>
      <div className="progress-bar-wrap">
        <div className="progress-label">
          <span>Progress</span><span>{progress}%</span>
        </div>
        <div className="progress-track"><div className="progress-fill pink" style={{width:`${progress}%`}} /></div>
      </div>
      <div className="tabs">
        {tabs.map((t,i)=>(
          <button key={i} className={`tab ${tab===i?"active pink":""}`} onClick={()=>{setTab(i);setCompleted(c=>({...c,[i]:true}));}}>
            {completed[i]?"✅ ":""}{t}
          </button>
        ))}
      </div>
      {tab===0 && <Ch2_Act1 />}
      {tab===1 && <Ch2_Act2 />}
      {tab===2 && <Ch2_Act3 />}
      {tab===3 && <Ch2_Act4 />}
      {progress===100 && (
        <div className="complete-banner">
          <h2>🏆 Chapter 2 Complete!</h2>
          <p>You've mastered division facts! You're a DiviMatch Champion!</p>
          <button className="next-btn" style={{background:"#fff",color:"#22c55e",margin:"0 auto"}} onClick={()=>setPage("home")}>
            Back to Home 🏠
          </button>
        </div>
      )}
    </div>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <Nav setPage={setPage} />
        {page === "home" && <Home setPage={setPage} />}
        {page === "chapter1" && <Chapter1 setPage={setPage} />}
        {page === "chapter2" && <Chapter2 setPage={setPage} />}
      </div>
    </>
  );
}
