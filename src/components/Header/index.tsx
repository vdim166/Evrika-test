import { useState } from "react";
import styles from "./styles.module.scss";
import { Button } from "../../shared/ui/Button";
import { Modal } from "../../shared/ui/Modal";
import { UserForm } from "../modals/UserForm";
import { MODAL_STATES } from "../modals/UserForm/consts";
import { useUsers } from "../../context/UserProvider";
import type { User } from "../../types/User";

export const Header = () => {
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);

  const { addUser } = useUsers();

  const handleAddUser = (data: User) => {
    addUser(data);
  };

  return (
    <div className={styles.header}>
      <h2>Пользователи</h2>
      <Button
        onClick={() => {
          setIsAddUserModalOpen(true);
        }}
      >
        Добавить пользователя
      </Button>

      <Modal
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
      >
        <UserForm
          onSubmit={handleAddUser}
          mode={MODAL_STATES.CREATE}
          closeModal={() => setIsAddUserModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
