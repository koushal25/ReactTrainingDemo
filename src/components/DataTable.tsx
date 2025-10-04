import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

interface RowData {
  No: number;
  Name: string;
  Address: string;
}

interface DataTableProps {
  rows: RowData[];
  onEdit?: (row: RowData) => void;
  onDelete?: (No: number) => void;
}

const DataTable: React.FC<DataTableProps> = ({ rows, onDelete }) => {


  const navigate = useNavigate();
  
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Address</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.No}>
              <TableCell>{row.No}</TableCell>
              <TableCell>{row.Name}</TableCell>
              <TableCell>{row.Address}</TableCell>
              <TableCell align="center">
                <IconButton
                  color="primary"
                  onClick={() => navigate(`/edit/${row.No}`, { state: row })}
                >
                  <EditIcon />
                </IconButton>
                <IconButton
                  color="error"
                  onClick={() => onDelete && onDelete(row.No)}
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DataTable;
