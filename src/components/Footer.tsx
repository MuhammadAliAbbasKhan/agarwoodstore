import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Information Column */}
          <div className={styles.column}>
            <h3 className={styles.title}>Information</h3>
            <ul className={styles.linkList}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/profile">Profile</Link></li>
              <li><Link href="/reseller">Reseller</Link></li>
              <li><Link href="/how-to-buy">How to Buy</Link></li>
              <li><Link href="/custom-design">Custom Design</Link></li>
              <li><Link href="/payment">Payment</Link></li>
              <li><Link href="/shipping">Shipping</Link></li>
              <li><Link href="/testimony">Testimony</Link></li>
              <li><Link href="/articles">Articles</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Us Column */}
          <div className={styles.column}>
            <h3 className={styles.title}>Contact Us</h3>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.icon}>📍</span>
                Address coming soon
              </li>
              <li>
                <span className={styles.icon}>📞</span>
                Phone coming soon
              </li>
              <li>
                <span className={styles.icon}>✉️</span>
                Email coming soon
              </li>
            </ul>
            <h3 className={styles.title} style={{ marginTop: '20px' }}>Visitor</h3>
            <div className={styles.visitorCounter}>
               {/* Placeholder for visitor counter */}
               <div className={styles.visitorBox}>
                 <strong>Visitors</strong>
                 <div className={styles.flagGrid}>
                   <span>🇨🇳 42,193</span>
                   <span>🇲🇾 1,440</span>
                   <span>🇺🇸 12,509</span>
                   <span>🇮🇳 1,278</span>
                   <span>🇹🇼 11,245</span>
                   <span>🇪🇸 1,195</span>
                   <span>🇮🇩 9,184</span>
                   <span>🇻🇳 1,099</span>
                   <span>🇸🇦 2,172</span>
                   <span>🇰🇼 1,055</span>
                 </div>
                 <div className={styles.flagFooter}>FLAG counter</div>
               </div>
            </div>
          </div>

          {/* Payment Column */}
          <div className={styles.column}>
            <h3 className={styles.title}>Payment</h3>
            <div className={styles.logoList}>
              <div className={styles.logoItem}>PayPal</div>
              <div className={styles.logoItem}>Western Union</div>
              <div className={styles.logoItem}>BCA</div>
              <div className={styles.logoItem}>BNI</div>
              <div className={styles.logoItem}>bii</div>
              <div className={styles.logoItem}>mandiri</div>
              <div className={styles.logoItem}>CIMB NIAGA</div>
            </div>
          </div>

          {/* Shipping Column */}
          <div className={styles.column}>
            <h3 className={styles.title}>Shipping</h3>
            <div className={styles.logoList}>
              <div className={styles.logoItem}>Pos Indonesia</div>
              <div className={styles.logoItem}>EMS</div>
              <div className={styles.logoItem}>DHL</div>
              <div className={styles.logoItem}>FedEx</div>
              <div className={styles.logoItem}>JNE</div>
              <div className={styles.logoItem}>J&T Express</div>
              <div className={styles.logoItem}>TNT</div>
            </div>
          </div>

          {/* Marketplace Column */}
          <div className={styles.column}>
            <h3 className={styles.title}>Marketplace</h3>
            <div className={styles.logoList}>
              <div className={styles.logoItem}>KASKUS</div>
              <div className={styles.logoItem}>Bukalapak</div>
              <div className={styles.logoItem}>Tokopedia</div>
              <div className={styles.logoItem}>Shopee</div>
              <div className={styles.logoItem}>LAZADA</div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.bottomContainer}>
          <div className={styles.copyright}>
            <p>Copyright © 2016-2020 Agarwoodstore All Rights Reserved</p>
          </div>
          {/* TODO: add verified social links */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
