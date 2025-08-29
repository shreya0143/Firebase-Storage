import { useState } from "react";
import "./App.css";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth"; // ✅ sahi import
import { auth } from "./firebase/firebase";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const handleGoogleLogin = () => {
    const provider = new GoogleAuthProvider(); // ✅ naya provider banao
    signInWithPopup(auth, provider)
      .then((result) => {
        console.log("✅ Google Login Successful");
        console.log("User:", result.user);
        alert(`Welcome ${result.user.displayName}`);
      })
      .catch((err) => console.log("❌ Google Login Error:", err.message));
  };

  return (
    <>
      <Button onClick={handleGoogleLogin} variant="danger">
        Sign in with Google
      </Button>
      <br /> <br />
      <Button type="submit" variant="primary">
        Submit
      </Button>
    </>
  );
}

export default App;
