import styles from './Calculator.module.scss';

export function TitleBar() {
  const handleClose = () => window.windowControls?.close();
  const handleMinimize = () => window.windowControls?.minimize();

  return (
      <div className={styles.titleBar}>

        <span className={styles.titleBarTitle}>Bunny calcy</span>
        <button
          className={styles.close}
          onClick={handleClose}
          aria-label="Close"
        >
          <span>×</span>
        </button>
        <button
          className={styles.minimize}
          onClick={handleMinimize}
          aria-label="Minimize"
        >
          <span>−</span>
        </button>
       </div>
  );
}