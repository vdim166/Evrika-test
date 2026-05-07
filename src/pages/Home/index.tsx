import styles from "./styles.module.scss";
import { Table } from "../../components/Table";
import { Header } from "../../components/Header";

export const Home = () => {
  return (
    <main className={styles.main}>
      <Header />
      <Table />
    </main>
  );
};
