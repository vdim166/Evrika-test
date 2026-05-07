import { useState, type MouseEvent, type SubmitEvent } from "react";
import styles from "./styles.module.scss";
import { TextField } from "../../../shared/ui/TextField";
import { Button } from "../../../shared/ui/Button";
import type { modalType } from "../../../types/modalType";
import type { User } from "../../../types/User";

type UserFormProps = {
  mode: "CREATE" | "EDIT";
  user?: User;
  onSubmit: (data: User) => void;
} & modalType;

export const UserForm = ({ onSubmit, user, closeModal }: UserFormProps) => {
  const [errors, setErrors] = useState<Record<string, boolean>>({});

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

    const payload = {
      id: user?.id ?? crypto.randomUUID(),
      lastName: String(formData.get("lastName") || ""),
      firstName: String(formData.get("firstName") || ""),
      patronymic: String(formData.get("patronymic") || ""),
      email: String(formData.get("email") || ""),
      login: String(formData.get("login") || ""),
    };

    onSubmit(payload);

    closeModal();
  };
  return (
    <div>
      <h2 className={styles.modalName}>Создание пользователя</h2>

      <form onSubmit={submitHandle}>
        <div className={styles.fields}>
          <TextField
            label="Фамилия"
            name="lastName"
            error={errors.lastName}
            defaultValue={user?.lastName}
          />
          <TextField
            label="Имя"
            name="firstName"
            error={errors.firstName}
            defaultValue={user?.firstName}
          />
          <TextField
            label="Отчество"
            name="patronymic"
            error={errors.patronymic}
            defaultValue={user?.patronymic}
          />
          <TextField
            label="E-mail"
            name="email"
            error={errors.email}
            defaultValue={user?.email}
          />
          <TextField
            label="Логин"
            name="login"
            error={errors.login}
            defaultValue={user?.login}
          />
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
