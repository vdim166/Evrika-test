import type { MouseEvent } from "react";
import { Button } from "../../shared/ui/Button";
import { TextField } from "../../shared/ui/TextField";
import styles from "./styles.module.scss";

type AddUserModalProps = {
  closeModal: () => void;
};

export const AddUserModal = ({ closeModal }: AddUserModalProps) => {
  const resetHandle = (
    e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>,
  ) => {
    e.preventDefault();
  };

  const submitHandle = (
    e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>,
  ) => {
    e.preventDefault();
  };
  return (
    <div className={styles.main}>
      <h2 className={styles.modalName}>Создание пользователя</h2>

      <form>
        <div className={styles.fields}>
          <TextField label="Фамилия" />
          <TextField label="Имя" />
          <TextField label="Отчество" />
          <TextField label="E-mail" />
          <TextField label="Логин" />
        </div>

        <div className={styles.buttons}>
          <Button variant="secondary" onClick={resetHandle}>
            Отменить
          </Button>
          <Button type="submit" onClick={submitHandle}>
            Сохранить
          </Button>
        </div>
      </form>
    </div>
  );
};
