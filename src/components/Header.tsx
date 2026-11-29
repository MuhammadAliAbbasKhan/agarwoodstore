import React from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <div className={styles.logoIcon}>
          {/* Placeholder for the tree icon */}
          <svg viewBox="0 0 24 24" width="64" height="64" stroke="var(--accent-gold)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22v-6c0-2-1-3-3-4s-3-2-3-4a4 4 0 0 1 8 0c0 2-1 3-3 4s-3 2-3 4v6" />
            <path d="M12 6c0-2 1-3 3-4s3-2 3-4a4 4 0 0 1-8 0c0 2 1 3 3 4s3 2 3 4" />
            <circle cx="12" cy="7" r="4" fill="var(--accent-gold)" />
            <path d="M7 11c-2-1-4 0-5 2s0 4 2 5" fill="var(--accent-gold)" />
            <path d="M17 11c2-1 4 0 5 2s0 4-2 5" fill="var(--accent-gold)" />
          </svg>
        </div>
        <div className={styles.logoText}>
          <h1>AGARWOODSTORE</h1>
          <p>BIG SUPPLIER AGARWOOD FROM INDONESIA</p>
        </div>
      </div>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li><Link href="/">HOME</Link></li>
          <li><Link href="/profile">PROFILE</Link></li>
          <li><Link href="/reseller">RESELLER</Link></li>
          <li><Link href="/how-to-buy">HOW TO BUY</Link></li>
          <li><Link href="/custom-design">CUSTOM DESIGN</Link></li>
          <li><Link href="/payment">PAYMENT</Link></li>
          <li><Link href="/shipping">SHIPPING</Link></li>
          <li><Link href="/testimony">TESTIMONY</Link></li>
          <li><Link href="/articles">ARTICLES</Link></li>
          <li><Link href="/contact-us">CONTACT US</Link></li>
          <li><Link href="/faq">FAQ</Link></li>
          <li><Link href="/ads">ADS</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
