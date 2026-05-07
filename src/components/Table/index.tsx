import { useState } from "react";
import { useUsers } from "../../context/UserProvider";
import { Modal } from "../../shared/ui/Modal";
import { ActionMenu } from "../ActionMenu";
import styles from "./styles.module.scss";
import { DeleteUserModal } from "../modals/DeleteUserModal";
import { UserForm } from "../modals/UserForm";
import { MODAL_STATES } from "../modals/UserForm/consts";
import type { User } from "../../types/User";

type ActiveAction = { type: keyof typeof MODAL_STATES; userId: string } | null;

export const Table = () => {
  const [activeAction, setActiveAction] = useState<ActiveAction>(null);

  const { users, editUser } = useUsers();

  const editUserHandle = (data: User) => {
    editUser(data);
  };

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
        {activeAction?.type === MODAL_STATES.EDIT && (
          <UserForm
            mode={MODAL_STATES.EDIT}
            user={users.find((user) => activeAction.userId === user.id)}
            onSubmit={editUserHandle}
            closeModal={() => setActiveAction(null)}
          />
        )}

        {activeAction?.type === MODAL_STATES.DELETE && (
          <DeleteUserModal
            id={activeAction.userId}
            closeModal={() => setActiveAction(null)}
          />
        )}
      </Modal>
    </>
  );
};
