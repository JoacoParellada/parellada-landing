'use client';
import Link from 'next/link';
import styles from './BrandBanner.module.css';


export default function HomenajeBanner() {
  return (
    <section className={styles.sectionContainer}>
      <h3 className={styles.titulo}><Link href="/carlos-parellada">HOMENAJE AL DR CARLOS A. PARELLADA</Link></h3>
    </section>
  );
}
