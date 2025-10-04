import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AppBar, Toolbar, InputBase, Box } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import { useDispatch } from "react-redux";
import { setSearchTerm } from "../redux/userSlice";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": { backgroundColor: alpha(theme.palette.common.white, 0.25) },
  marginLeft: theme.spacing(2),
  width: "auto",
  flexGrow: 0,
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    width: "20ch",
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("sm")]: {
      "&:focus": { width: "30ch" },
    },
  },
}));

const Navbar: React.FC = () => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    dispatch(setSearchTerm(e.target.value));
  };

  return (
    <AppBar position="static" color="primary">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Links on the left */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
          <span style={{ color: "white" }}>|</span>
          <Link to="/about" style={{ color: "white", textDecoration: "none" }}>About</Link>
          <span style={{ color: "white" }}>|</span>
          <Link to="/contact" style={{ color: "white", textDecoration: "none" }}>Contact Us</Link>
          <span style={{ color: "white" }}>|</span>
          <Link to="/db" style={{ color: "white", textDecoration: "none" }}>Dashboard</Link>
          <span style={{ color: "white" }}>|</span>
          <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
        </Box>

        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search…"
            value={search}
            onChange={handleSearchChange}
            inputProps={{ "aria-label": "search" }}
          />
        </Search>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
