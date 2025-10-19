import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>
        &copy; {new Date().getFullYear()} Contact Manager. تمامی حقوق محفوظ است.
      </p>
      <div className={styles.socialLinks}>
        <a
          href="https://github.com/abolfazlbanaei"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/abolfazl-banaei-8394a329a"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;