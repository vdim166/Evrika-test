import { useUsers } from "../../../context/UserProvider";
import { Button } from "../../../shared/ui/Button";
import type { modalType } from "../../../types/modalType";
import styles from "./styles.module.scss";

type DeleteUserModalProps = {
  id: string;
} & modalType;

export const DeleteUserModal = ({ id, closeModal }: DeleteUserModalProps) => {
  const { users, deleteUser } = useUsers();

  const user = users.find((user) => user.id === id);

  if (!user) return;

  const handleDelete = () => {
    deleteUser(user.id);
    closeModal();
  };

  return (
    <div>
      <h2 className={styles.modalName}>Удаление пользователя</h2>

      <p className={styles.descriprion}>
        Вы действительно хотите удалить пользователя «
        {`${user.lastName} ${user.firstName} ${user.patronymic}`}»?
      </p>

      <div className={styles.buttons}>
        <Button variant="secondary" onClick={closeModal}>
          Отменить
        </Button>
        <Button onClick={handleDelete}>Удалить</Button>
      </div>
    </div>
  );
};
