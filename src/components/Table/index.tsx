import { ActionMenu } from "../ActionMenu";
import styles from "./styles.module.scss";

export const Table = () => {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Фамилия</th>
          <th>Имя</th>
          <th>Отчество</th>
          <th>E-mail</th>
          <th>Логин</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>Петров</td>
          <td>Петр</td>
          <td>Сергеевич</td>
          <td>petrov_ps@mail.com</td>
          <td>petrov_ps</td>
          <td>
            <ActionMenu />
          </td>
        </tr>
        <tr>
          <td>Петров</td>
          <td>Петр</td>
          <td>Сергеевич</td>
          <td>petrov_ps@mail.com</td>
          <td>petrov_ps</td>
          <td>
            <ActionMenu />
          </td>
        </tr>
        <tr>
          <td>Петров</td>
          <td>Петр</td>
          <td>Сергеевич</td>
          <td>petrov_ps@mail.com</td>
          <td>petrov_ps</td>
          <td>
            <ActionMenu />
          </td>
        </tr>
      </tbody>
    </table>
  );
};
