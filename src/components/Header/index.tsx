import { useState } from "react";
import styles from "./styles.module.scss";
import { Button } from "../../shared/ui/Button";
import { Modal } from "../../shared/ui/Modal";
import { AddUserModal } from "../modals/AddUserModal";

export const Header = () => {
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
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
        <AddUserModal closeModal={() => setIsAddUserModalOpen(false)} />
      </Modal>
    </div>
  );
};
