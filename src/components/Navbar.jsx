import styles from "./Navbar.module.css";

function Navbar() {
  const githublink = "https://github.com/abolfazlbanaei";
  const linkedLink = "https://www.linkedin.com/in/abolfazl-banaei-8394a29a";
  return (
    <nav className={styles.navbar}>
      <h1 className={styles.title}>
        <span role="img" aria-label="contact-emoji">
          📲
        </span>
        Contact Manager
      </h1>
      <div className={styles.links}>
        <a
          href={githublink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          GitHub
        </a>

        <a
          href={linkedLink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          LinkedIn
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
