"use client";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link href="#inicio">
        <img
          src="iconos/Logo-Parellada.png"
          alt="Logo"
          className={styles.logo}
        />
      </Link>
      <ul className={styles.menu}>
        <li>
          <Link href="#inicio">INICIO</Link>
        </li>
        <li>
          <Link href="#nosotros">NOSOTROS</Link>
        </li>
        <li>
          <Link href="#servicios">SERVICIOS</Link>
        </li>
        <li>
          <Link href="#contacto">CONTACTO</Link>
        </li>
      </ul>
    </nav>
  );
}
