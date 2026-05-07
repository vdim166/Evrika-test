import { useState, type MouseEvent, type SubmitEvent } from "react";
import styles from "./styles.module.scss";
import { useUsers } from "../../../context/UserProvider";
import { TextField } from "../../../shared/ui/TextField";
import { Button } from "../../../shared/ui/Button";
import type { modalType } from "../../../types/modalType";

export const AddUserModal = ({ closeModal }: modalType) => {
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const { addUser } = useUsers();

  const resetHandle = (
    e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>,
  ) => {
    e.preventDefault();
    setErrors({});

    e.currentTarget.form?.reset();
  };

  const submitHandle = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const lastName = String(formData.get("lastName") || "");
    const firstName = String(formData.get("firstName") || "");
    const email = String(formData.get("email") || "");
    const patronymic = String(formData.get("patronymic") || "");
    const login = String(formData.get("login") || "");

    const errors: Record<string, boolean> = {};

    if (!lastName.trim()) {
      errors.lastName = true;
    }

    if (!firstName.trim()) {
      errors.firstName = true;
    }

    if (!patronymic.trim()) {
      errors.patronymic = true;
    }

    if (!login.trim()) {
      errors.login = true;
    }

    if (!email.trim() || !email.includes("@")) {
      errors.email = true;
    }

    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }

    addUser({
      id: crypto.randomUUID(),
      lastName,
      firstName,
      patronymic,
      email,
      login,
    });

    closeModal();
  };
  return (
    <div>
      <h2 className={styles.modalName}>Создание пользователя</h2>

      <form onSubmit={submitHandle}>
        <div className={styles.fields}>
          <TextField label="Фамилия" name="lastName" error={errors.lastName} />
          <TextField label="Имя" name="firstName" error={errors.firstName} />
          <TextField
            label="Отчество"
            name="patronymic"
            error={errors.patronymic}
          />
          <TextField label="E-mail" name="email" error={errors.email} />
          <TextField label="Логин" name="login" error={errors.login} />
        </div>

        <div className={styles.buttons}>
          <Button variant="secondary" onClick={resetHandle}>
            Отменить
          </Button>
          <Button type="submit">Сохранить</Button>
        </div>
      </form>
    </div>
  );
};
