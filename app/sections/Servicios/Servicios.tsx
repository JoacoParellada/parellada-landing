"use client";
import Image from "next/image";
import styles from "./Servicios.module.css";

export default function Servicios() {
  return (
    <section id="servicios" className={styles.servicios}>
      <h3 className={styles.subtituloSeccion}>SOLUCIONES LEGALES</h3>
      <h2 className={styles.titulo}>SERVICIOS</h2>

      <div className={styles.grid}>
        {/* Servicio 1 */}
        <div className={styles.card}>
          <div className={styles.imagen}>
            <Image
              src="/iconos/laborales.png"
              alt="Imagen Servicio Derecho Laboral"
              width={80}
              height={70}
              priority
            />
          </div>
          <h3 className={styles.subtitulo}>Derecho Laboral</h3>
          <ul className={styles.lista}>
            <li>Accidentes laborales</li>
            <li>Despidos</li>
            <li>Asesoramiento empresario</li>
            <li>Conciliaciones</li>
          </ul>
        </div>

        {/* Servicio 2 */}
        <div className={styles.card}>
          <div className={styles.imagen}>
            <Image
              src="/iconos/comerciales.png"
              alt="Imagen Servicio Derecho Comercial"
              width={80}
              height={70}
              priority
            />
          </div>
          <h3 className={styles.subtitulo}>Derecho Comercial</h3>
          <ul className={styles.lista}>
            <li>Contratos empresariales</li>
            <li>Constitución de Sociedades</li>
            <li>Asesoramiento Preventivo</li>
            <li>Concursos y Quiebras</li>
          </ul>
        </div>

        {/* Servicio 3 */}
        <div className={styles.card}>
          <div className={styles.imagen}>
            <Image
              src="/iconos/civiles.png"
              alt="Imagen Servicios Derecho Civil"
              width={80}
              height={70}
              priority
            />
          </div>
          <h3 className={styles.subtitulo}>Derecho Civil</h3>
          <ul className={styles.lista}>
            <li>Daños y Perjuicios</li>
            <li>Sucesiones</li>
            <li>Derecho del consumidor</li>
            <li>Accidentes de transito</li>
            <li>Ejecuciones</li>
          </ul>
        </div>

        <div className={styles.card}>
          <div className={styles.imagen}>
            <Image
              src="/iconos/reales.png"
              alt="Imagen Servicios Derechos Reales"
              width={80}
              height={70}
              priority
            />
          </div>
          <h3 className={styles.subtitulo}>Derecho Reales</h3>
          <ul className={styles.lista}>
            <li>Escrituración</li>
            <li>División de dominios</li>
            <li>Hipotecas</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
