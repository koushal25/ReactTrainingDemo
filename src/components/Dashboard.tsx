
import { FunctionComponent, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "./DataTable";
import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { fetchUsers, deleteUser } from "../redux/userSlice";
import axios from "axios";

interface DashboardProps {

}

const Dashboard: FunctionComponent<DashboardProps> = () => {


    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const { users, loading } = useSelector((state: RootState) => state.users);

    useEffect(() => {
        if (users.length === 0) {
            dispatch(fetchUsers());
        }
    }, [dispatch, users.length]);

    const handleDelete = async (No: number) => {
        try {
            const token = localStorage.getItem("token");
       
            await axios.delete(`http://localhost:9999/emps/${No}`, {
                headers: { Authorization: "Bearer " + token },
            });

            dispatch(deleteUser(No));
        } catch (err) {
            console.error("Failed to delete user:", err);
        }
    };
    const searchTerm = useSelector((state: RootState) => state.users.searchTerm);
    const filteredUsers = users.filter(
        u =>
            u.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.Address.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <>
            <div style={{ padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h1>Dashboard</h1>
                    <Button variant="contained" sx={{ marginRight: "9vw" }} color="primary" onClick={() => navigate("/add")}>
                        Add User
                    </Button>
                </div>

                {loading ? <p>Loading...</p> : <DataTable rows={filteredUsers} onDelete={handleDelete} />}
            </div>


        </>
    );
}

export default Dashboard;