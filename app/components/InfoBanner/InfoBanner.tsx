import styles from './InfoBanner.module.css';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaRegClock } from 'react-icons/fa';

export default function InfoBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.item}>
        <FaMapMarkerAlt className={styles.icon} />
        <div>
          <p className={styles.label}>Ubicación</p>
          <p className={styles.value}>Perú 529, Ciudad de Mendoza</p>
        </div>
      </div>
      <div className={styles.item}>
        <FaPhoneAlt className={styles.icon} />
        <div>
          <p className={styles.label}>Teléfono</p>
          <p className={styles.value}>+54 (261) 4255726</p>
        </div>
      </div>
      <div className={styles.item}>
        <FaEnvelope className={styles.icon} />
        <div>
          <p className={styles.label}>Email</p>
          <p className={styles.value}>notificaciones@parellada.com.ar</p>
        </div>
      </div>
    </section>
  );
}
