import styles from "./styles.module.scss";

import { Table } from "../../components/Table";
import { Button } from "../../shared/ui/Button";

export const Home = () => {
  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h2>Пользователи</h2>
        <Button>Добавить пользователя</Button>
      </div>

      <Table />
    </main>
  );
};
