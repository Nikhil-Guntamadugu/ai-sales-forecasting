import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({});

  const handleRegister = async () => {
    if (!form.first || !form.last || !form.email || !form.pass) {
      alert("Please fill all fields");
      return;
    }

    if (form.pass !== form.confirm) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: form.first + " " + form.last,
          email: form.email,
          password: form.pass,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration successful!");
        navigate("/login");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Registration failed!");
    }
  };

  return (
    <motion.div
      className="glass"
      style={{ width: "400px", margin: "100px auto" }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2>Register</h2>

      <input
        placeholder="First Name"
        onChange={(e) => setForm({ ...form, first: e.target.value })}
      />

      <input
        placeholder="Last Name"
        onChange={(e) => setForm({ ...form, last: e.target.value })}
      />

      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, pass: e.target.value })}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        onChange={(e) => setForm({ ...form, confirm: e.target.value })}
      />

      <button onClick={handleRegister}>Register</button>
    </motion.div>
  );
}

export default Register;