import styles from './Contacto.module.css';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaRegClock, FaBalanceScale } from 'react-icons/fa';

export default function Contacto() {
  return (
    <section id="contacto" className={styles.contacto}>
      <div className={styles.contenedor}>
        <div className={styles.columnaIzquierda}>
          <div className={styles.titulo}>
            <FaBalanceScale className={styles.iconTitulo} />
            <div>
              <h2 className={styles.tituloPrincipal}>CONTÁCTENOS</h2>
            </div>
          </div>
          <ul className={styles.lista}>
            <li>
              <FaPhoneAlt className={styles.icono} />
              <div>
                <strong>Teléfono</strong>
                <p>+54 (261) 4255726</p>
              </div>
            </li>
            <li>
              <FaEnvelope className={styles.icono} />
              <div>
                <strong>Email</strong>
                <p>notificaciones@parellada.com.ar</p>
              </div>
            </li>
            <li>
              <FaMapMarkerAlt className={styles.icono} />
              <div>
                <strong>Ubicación</strong>
                <p>Perú 529, Ciudad de Mendoza</p>
              </div>
            </li>
          </ul>
        </div>
        <div className={styles.columnaDerecha}>
          <iframe
            title="Ubicación Estudio Jurídico Parellada"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3350.1242214888102!2d-68.85224652368335!3d-32.89488377361461!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e090f84008c3d%3A0xc02d77e9572d7390!2sEstudio%20jur%C3%ADdico%20%22Parellada%20y%20Asociados%22!5e0!3m2!1ses!2sar!4v1751308996229!5m2!1ses!2sar"            width="100%"
            height="100%"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
