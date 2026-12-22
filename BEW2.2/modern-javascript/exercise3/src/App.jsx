import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    setSubmittedEmail(email);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSubmittedEmail("");
    setIsSubmitted(false);
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "30px auto",
        fontFamily: "sans-serif",
      }}
    >
      {!isSubmitted ? (
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <h2>Newsletter Subscription</h2>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              padding: "10px",
              fontSize: "14px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: "10px",
              fontSize: "14px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "10px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Subscribe
          </button>
        </form>
      ) : (
        <div
          style={{
            backgroundColor: "#d1fae5",
            color: "#065f46",
            padding: "16px",
            borderRadius: "6px",
            border: "1px solid #a7f3d0",
            textAlign: "center",
          }}
        >
          <p style={{ margin: "0 0 12px 0", fontWeight: "500" }}>
            Please check your email ({submittedEmail}) for confirmation
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
