import { useState } from "react";
import styles from "./styles.module.scss";
import { Button } from "../../shared/ui/Button";
import { Modal } from "../../shared/ui/Modal";
import { AddUserModal } from "../modals/AddUserModal";

export const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className={styles.header}>
      <h2>Пользователи</h2>
      <Button
        onClick={() => {
          setIsModalOpen(true);
        }}
      >
        Добавить пользователя
      </Button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <AddUserModal closeModal={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};
