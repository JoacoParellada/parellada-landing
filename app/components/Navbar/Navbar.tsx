"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <Link href="#inicio" onClick={() => setOpen(false)}>
        <img
          src="iconos/Logo-Parellada.png"
          alt="Logo"
          className={styles.logo}
        />
      </Link>

      <button
        className={styles.hamburger}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="primary-menu"
        onClick={() => setOpen((s) => !s)}
        type="button"
      >
        <span className={styles.line} />
        <span className={styles.line} />
        <span className={styles.line} />
      </button>

      <ul
        id="primary-menu"
        className={`${styles.menu} ${open ? styles.open : ""}`}
        role="menu"
      >
        <li role="none">
          <Link href="#inicio" onClick={() => setOpen(false)} role="menuitem">
            INICIO
          </Link>
        </li>
        <li role="none">
          <Link href="#nosotros" onClick={() => setOpen(false)} role="menuitem">
            NOSOTROS
          </Link>
        </li>
        <li role="none">
          <Link
            href="#servicios"
            onClick={() => setOpen(false)}
            role="menuitem"
          >
            SERVICIOS
          </Link>
        </li>
        <li role="none">
          <Link href="#contacto" onClick={() => setOpen(false)} role="menuitem">
            CONTACTO
          </Link>
        </li>
      </ul>
    </nav>
  );
}
