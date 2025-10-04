import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { TextField, Button, Paper, Box, Typography, Alert, Snackbar } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../redux/store";
import { updateUser } from "../redux/userSlice"
import axios from "axios";

// Update User interface
export interface User {
    No: number;
    Name: string;
    Address: string;
}

const Details: React.FC = () => {
    const { No } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const [openToast, setOpenToast] = useState(false);

    const users = useSelector((state: RootState) => state.users.users);

    const rowFromState = location.state as User | undefined;

    const [formData, setFormData] = useState<User>({
        No: rowFromState?.No || Number(No),
        Name: rowFromState?.Name || "",
        Address: rowFromState?.Address || "",
    });

    useEffect(() => {
        if (!rowFromState) {
            const user = users.find(u => u.No === Number(No));
            if (user) setFormData(user);
        }
    }, [No, rowFromState, users]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: name === "No" ? Number(value) : value });
    };

    const handleSubmit = async () => {
        try {
            await axios.put(`http://localhost:9999/emps/${formData.No}`, formData, {
                headers: { Authorization: "Bearer " + localStorage.getItem("token") },
            });
            dispatch(updateUser(formData)); 
            setOpenToast(true);

            
            setTimeout(() => navigate("/db"), 1500);
        } catch (err) {
            console.error(err);
        }
    };

    const handleCloseToast = () => {
        setOpenToast(false);
    };

    return (
        <Box component={Paper} sx={{ maxWidth: 400, mx: "auto", mt: 5, p: 3 }}>
            <Typography variant="h6" gutterBottom>
                Edit User #{formData.No}
            </Typography>

            <TextField
                label="No"
                name="No"
                type="number"
                value={formData.No}
                fullWidth
                margin="normal"
                disabled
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
                Save
            </Button>

            <Snackbar
                open={openToast}
                autoHideDuration={3000}
                onClose={handleCloseToast}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <Alert onClose={handleCloseToast} severity="success" sx={{ width: "100%" }}>
                    Record updated successfully!
                </Alert>
            </Snackbar>
        </Box>


    );
};

export default Details;
