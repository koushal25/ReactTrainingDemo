import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Paper, Box, Typography, Alert, Snackbar } from "@mui/material";
import axios from "axios";
import { addUser, fetchUsers } from "../redux/userSlice";
import { AppDispatch } from "../redux/store";
import { useDispatch } from "react-redux";

// Use capitalized keys
interface User {
    No: number;
    Name: string;
    Address: string;
}

const AddUser: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const [formData, setFormData] = useState<User>({
        No: 0,
        Name: "",
        Address: "",
    });

     const [openToast, setOpenToast] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === "No" ? Number(value) : value,
        });
    };

    const handleSubmit = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post<User>("http://localhost:9999/emps", formData, {
                headers: { Authorization: "Bearer " + token },
            });

            dispatch(addUser(res.data));

            setOpenToast(true);
            setTimeout(() => navigate("/db"), 1500);
            dispatch(fetchUsers());
        } catch (err) {
            console.error("Failed to add user:", err);
        }
    };
     const handleCloseToast = () => {
        setOpenToast(false);
    };

    return (
        <Box component={Paper} sx={{ maxWidth: 400, mx: "auto", mt: 5, p: 3 }}>
            <Typography variant="h6" gutterBottom>
                Add New User
            </Typography>

            <TextField
                label="Roll No"
                name="No"
                type="number"
                value={formData.No || ""}
                onChange={handleChange}
                fullWidth
                margin="normal"
            />
            <TextField
                label="Name"
                name="Name"
                value={formData.Name}
                onChange={handleChange}
                fullWidth
                margin="normal"
            />
            <TextField
                label="Address"
                name="Address"
                value={formData.Address}
                onChange={handleChange}
                fullWidth
                margin="normal"
            />

            <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}
                fullWidth
                sx={{ mt: 2 }}
            >
                Add User
            </Button>

            <Snackbar
                open={openToast}
                autoHideDuration={3000}
                onClose={handleCloseToast}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <Alert onClose={handleCloseToast} severity="success" sx={{ width: "100%" }}>
                    Record added successfully!
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default AddUser;
