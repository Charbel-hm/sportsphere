import React from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import login from "../images/login.png";
import logo from "../images/logos/logo.png";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerGrid}>
        <div className={styles.logoContainer}>
          <Link to="/">
            <img src={logo} alt="Sport Sphere Logo" className={styles.logo} />
          </Link>
        </div>
        <div className={styles.navContainer}>
          <h1>Sport Sphere</h1>
        </div>
        <div className={styles.iconsContainer}>
          <Link to="/profile" className={styles.icon}>
            <img src={login} alt="Login" className={styles.iconImage} />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
