'use client';
import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

export default function Hero() {


  
  return (
    <section className={styles.hero} id="inicio">
      <div className={styles.overlay}>
        <h1 className={styles.title}>Estudio Jurídico Parellada & Asociados</h1>
        <p className={styles.description}>
          Más de 30 años acompañando a empresas y particulares con soluciones jurídicas.
        </p>
        <a href="#contacto" className={styles.button}>Contacto</a>
      </div>
    </section>
  );
}