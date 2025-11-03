"use client";
import styles from "./Nosotros.module.css";
import Image from "next/image";

export default function Nosotros() {
  return (
    <section id="nosotros" className={styles.nosotros}>
      <div className={styles.contenedor}>
        {/* Texto */}
        <div className={styles.texto}>
          <p className={styles.subtitulo}>NOSOTROS</p>
          <h2 className={styles.titulo}>QUIÉNES SOMOS</h2>
          <p className={styles.parrafo}>
            Nuestro estudio jurídico fue fundado en 1994 por el Dr. Carlos
            Parellada, abogado de destacada trayectoria en el ámbito jurídico y
            académico. Egresado de la Universidad Nacional de Buenos Aires en
            1976, se especializó en Derecho Civil y Derecho de las Nuevas
            Tecnologías. A lo largo de su carrera, se desempeñó como magistrado
            en la Provincia de Mendoza y fue Profesor Titular en diversas
            universidades del país, donde impartió cátedras en Derecho
            Informático, Derecho de las Obligaciones y Responsabilidad Civil, y
            Derecho Procesal Concursal. También fue fundador y director de
            publicaciones jurídicas de prestigio, así como autor de numerosos
            trabajos especializados.
          </p>
          <p className={styles.parrafo}>
            El equipo que actualmente integra nuestro estudio fue formado por
            él, y seguimos sus valores éticos y principios de excelencia,
            compromiso y responsabilidad. Nos dedicamos a brindar un
            asesoramiento legal integral, adaptado a las necesidades de nuestros
            clientes, con el objetivo de ofrecer soluciones eficaces y
            personalizadas para cada caso.
          </p>
        </div>

        {/* Imagen */}
      </div>
    </section>
  );
}
