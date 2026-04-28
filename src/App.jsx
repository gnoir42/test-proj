import { useState, useEffect } from "react";
import { db, auth } from "./firebase";
import BranchManager from "./BranchManager";
import Invoice from "./Invoice";

import {
  collection,
  addDoc
} from "firebase/firestore";

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "firebase/auth";

function App() {

  // Branch state
  const [activeBranch, setActiveBranch] = useState(null);

  // View toggle (inventory / invoice)
  const [view, setView] = useState("inventory");

  // Auth state
  const [user, setUser] = useState(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Inventory state
  const [productName, setProductName] = useState("");
  const [stock, setStock] = useState("");

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });

    return () => unsub();
  }, []);

  // Login
  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      alert("Login failed");
      console.error(err);
    }
  };

  // Logout
  const logout = async () => {
    await signOut(auth);
  };

  // Add inventory
  const addInventory = async () => {

    if (!productName || !stock) return;

    try {
      await addDoc(collection(db, "inventory"), {
        name: productName,
        stock: Number(stock),
        createdAt: new Date()
      });

      alert("Item Added!");

      setProductName("");
      setStock("");

    } catch (error) {
      console.error(error);
    }
  };

  // ---------------- LOGIN SCREEN ----------------

  if (!user) {
    return (
      <div style={{ padding: "30px" }}>
        <h1>Felix Quickwash Login</h1>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button onClick={login}>
          Login
        </button>

      </div>
    );
  }

  // ---------------- DASHBOARD ----------------

  return (
    <div style={{ padding: "30px" }}>

      <h1>Felix Quickwash Dashboard</h1>

      <p>Logged in as: {user.email}</p>

      <button onClick={logout}>
        Logout
      </button>

      <hr />

      {!activeBranch ? (

        <BranchManager setActiveBranch={setActiveBranch} />

      ) : (

        <div>

          <h2>{activeBranch.name}</h2>

          <button onClick={() => setActiveBranch(null)}>
            Back To Branches
          </button>

          <hr />

          {/* NAVIGATION */}
          <div style={{ marginBottom: "10px" }}>
            <button onClick={() => setView("inventory")}>
              Inventory
            </button>

            <button onClick={() => setView("invoice")}>
              Invoice
            </button>
          </div>

          {/* CONTENT SWITCH */}
          {view === "inventory" ? (

            <div>

              <h3>Add Inventory</h3>

              <input
                placeholder="Product Name"
                value={productName}
                onChange={(e) =>
                  setProductName(e.target.value)
                }
              />

              <br /><br />

              <input
                type="number"
                placeholder="Stock"
                value={stock}
                onChange={(e) =>
                  setStock(e.target.value)
                }
              />

              <br /><br />

              <button onClick={addInventory}>
                Add Inventory
              </button>

            </div>

          ) : (

            <Invoice />

          )}

        </div>

      )}

    </div>
  );
}

export default App;