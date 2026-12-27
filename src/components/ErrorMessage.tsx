import styles from './ErrorMessage.module.scss';

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => (
  <div className={styles.error} role="alert">
    <p>{message}</p>
    <button type="button" className={styles.button} onClick={onRetry}>
      Try again
    </button>
  </div>
);
