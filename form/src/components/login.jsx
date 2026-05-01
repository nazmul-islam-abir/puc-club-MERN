import axios from "axios";
import { useState } from "react";

export default function Login({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5001/api/auth/login", {
        email,
        password,
      });
      alert(res.data.msg);
    } catch (err) {
      alert(err.response.data.msg || "Error occurred");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300 w-full">
      <div className="bg-white p-14 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-2xl text-red-950 font-bold text-center mb-6">
          Log In
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded px-4 py-2 w-full"
          />
          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border rounded px-4 py-2 w-full"
          />
          <button
            type="submit"
            className="w-full border rounded bg-blue-950 text-white py-2 hover:bg-blue-800"
          >
            Submit
          </button>
        </form>
        <p className="mt-2 text-sm text-center">
          Don’t have account?{" "}
          <button className="hover:text-blue-800" onClick={onSwitch}>
            Register
          </button>
        </p>
      </div>
    </div>
  );
}
