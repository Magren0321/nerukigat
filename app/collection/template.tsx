import styles from './template.module.css';

export default function CollectionTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={styles.enter}>{children}</div>;
}
