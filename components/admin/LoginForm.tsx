"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        const responseText = await response.text();
        console.error("Login API error:", { status: response.status, response: responseText.slice(0, 300) });
        throw new Error(`सर्वर से सही response नहीं मिला (HTTP ${response.status})। सर्वर सेटिंग जाँचें।`);
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || data.message || "यूज़रनेम या पासवर्ड सही नहीं है।");
      router.replace("/admin");
      router.refresh();
    } catch (err) {
      console.error("Login error:", err);
      setError(err instanceof Error ? err.message : "लॉगिन नहीं हो सका। कृपया दोबारा कोशिश करें।");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-form-card">
      <div className="login-mobile-brand"><span className="login-brand-mark">AP</span><span>AP Today <b>News 24</b></span></div>
      <span className="login-form-kicker">WELCOME BACK</span>
      <h2>एडमिन लॉगिन</h2>
      <p className="login-form-subtitle">आगे बढ़ने के लिए अपने अकाउंट में लॉगिन करें।</p>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="login-field">
          <label htmlFor="username">यूज़रनेम</label>
          <div className="login-input-wrap"><span aria-hidden="true">♙</span><input id="username" type="text" autoComplete="username" placeholder="अपना यूज़रनेम लिखें" value={username} onChange={(e) => setUsername(e.target.value)} required disabled={loading} /></div>
        </div>
        <div className="login-field">
          <label htmlFor="password">पासवर्ड</label>
          <div className="login-input-wrap"><span aria-hidden="true">⌑</span><input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="अपना पासवर्ड लिखें" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={loading} /><button className="password-toggle" type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "पासवर्ड छिपाएँ" : "पासवर्ड दिखाएँ"}>{showPassword ? "छिपाएँ" : "दिखाएँ"}</button></div>
        </div>
        {error && <div className="login-error" role="alert"><strong>लॉगिन नहीं हुआ</strong><span>{error}</span></div>}
        <button className="login-submit" type="submit" disabled={loading}>{loading ? <><span className="login-spinner" /> लॉगिन हो रहा है...</> : <>सुरक्षित लॉगिन करें <span aria-hidden="true">→</span></>}</button>
      </form>
      <div className="login-security-note"><span aria-hidden="true">▣</span><span>आपका कनेक्शन सुरक्षित है। अपनी लॉगिन जानकारी किसी के साथ साझा न करें।</span></div>
      <a className="login-home-link" href="/">← मुख्य वेबसाइट पर वापस जाएँ</a>
    </div>
  );
}
