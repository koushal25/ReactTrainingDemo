import React, { useState, BaseSyntheticEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, TextField, Paper, Typography, Snackbar, Alert } from "@mui/material";
import axios from "axios";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ username: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState(false);

  const token = localStorage.getItem("token");

  const handleChange = (e: BaseSyntheticEvent) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSignIn = async () => {
    try {
      const response = await axios.post("http://localhost:9999/signin", user);

      if (response.data.jwtoken) {
        localStorage.setItem("token", response.data.jwtoken);
        localStorage.setItem("isloggedIn", "true");
        setSuccessToast(true);

        setTimeout(() => navigate("/db", { replace: true }), 1000);
      } else {
        setError("Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      setError("Login failed. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isloggedIn");
    navigate("/login", { replace: true });
  };

  return (
    <Box
      component={Paper}
      sx={{ maxWidth: 400, mx: "auto", mt: 8, p: 4, display: "flex", flexDirection: "column", gap: 2 }}
    >
      <Typography variant="h5" textAlign="center">
        {token ? "Welcome Back!" : "Login Here"}
      </Typography>

      {!token ? (
        <>
          <TextField
            label="Username"
            name="username"
            value={user.username}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={user.password}
            onChange={handleChange}
            fullWidth
          />

          <Button variant="contained" color="primary" onClick={handleSignIn} fullWidth>
            Sign In
          </Button>
        </>
      ) : (
        <Button variant="outlined" color="secondary" onClick={handleLogout} fullWidth>
          Log Out
        </Button>
      )}

      {/* Success Toast */}
      <Snackbar
        open={successToast}
        autoHideDuration={3000}
        onClose={() => setSuccessToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setSuccessToast(false)} severity="success" sx={{ width: "100%" }}>
          Logged in successfully!
        </Alert>
      </Snackbar>

      {/* Error Snackbar */}
      <Snackbar
        open={!!error}
        autoHideDuration={3000}
        onClose={() => setError(null)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setError(null)} severity="error" sx={{ width: "100%" }}>
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Login;
