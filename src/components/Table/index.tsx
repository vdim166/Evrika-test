import { useState } from "react";
import { useUsers } from "../../context/UserProvider";
import { Modal } from "../../shared/ui/Modal";
import { ActionMenu } from "../ActionMenu";
import styles from "./styles.module.scss";
import { DeleteUserModal } from "../modals/DeleteUserModal";
type ActiveAction =
  | { type: "edit"; userId: string }
  | { type: "delete"; userId: string }
  | null;

export const Table = () => {
  const [activeAction, setActiveAction] = useState<ActiveAction>(null);

  const { users } = useUsers();

  return (
    <>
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
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td>{user.lastName}</td>
                <td>{user.firstName}</td>
                <td>{user.patronymic}</td>
                <td>{user.email}</td>
                <td>{user.login}</td>
                <td>
                  <ActionMenu
                    onSelect={(type) => {
                      setActiveAction({ userId: user.id, type });
                    }}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <Modal
        isOpen={activeAction !== null}
        onClose={() => setActiveAction(null)}
      >
        {/* {activeAction === "edit" && (
          <EditModal closeModal={() => setActiveAction(null)} />
        )} */}

        {activeAction?.type === "delete" && (
          <DeleteUserModal
            id={activeAction.userId}
            closeModal={() => setActiveAction(null)}
          />
        )}
      </Modal>
    </>
  );
};
