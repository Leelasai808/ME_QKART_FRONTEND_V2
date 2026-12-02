import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Avatar, Button, Stack } from "@mui/material";
import Box from "@mui/material/Box";
import React from "react";
import "./Header.css";
import { useHistory, Link } from "react-router-dom";

const Header = ({ children, hasHiddenAuthButtons }) => {
  const history = useHistory();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.clear();
    history.push("/login");
  };
    return (
      <Box className="header">
      <Box className="header-title">
        <img
          src="logo_light.svg"
          alt="QKart-icon"
        />
      </Box>
      {children}
      {hasHiddenAuthButtons ? (
        <Button
          className="explore-button"
          startIcon={<ArrowBackIcon />}
          variant="text"
          onClick={() => history.push("/")}
        >
          Back to explore
        </Button>

      ) : username ? (
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
        >

          <Avatar
            alt={username}
            src="avatar.png"
          />

          <p>{username}</p>

          <Button
            className="button"
            variant="contained"
            onClick={handleLogout}
          >
            LOGOUT
          </Button>

        </Stack>
      ) : (
        <Stack direction="row" spacing={2}>

          <Link to="/login">
            <Button variant="text">
              LOGIN
            </Button>
          </Link>

          <Link to="/register">
            <Button
              className="button"
              variant="contained"
            >
              REGISTER
            </Button>
          </Link>

        </Stack>
      )}
      </Box>
    );
};

export default Header;