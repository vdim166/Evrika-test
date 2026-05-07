import { useEffect, useRef, useState } from "react";
import { MenuIcon } from "../../shared/ui/icons/MenuIcon";
import styles from "./styles.module.scss";
import { EditIcon } from "../../shared/ui/icons/EditIcon";
import { DeleteIcon } from "../../shared/ui/icons/DeleteIcon";

type ActionMenuProps = {
  onSelect: (action: "edit" | "delete") => void;
};

export const ActionMenu = ({ onSelect }: ActionMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (action: "edit" | "delete") => {
    setIsOpen(false);
    onSelect(action);
  };

  return (
    <div className={styles.wrapper} ref={menuRef}>
      <button
        className={`${styles.actionMenu} ${isOpen ? styles.open : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <MenuIcon />
      </button>
      {isOpen && (
        <div className={styles.dropdown}>
          <button
            className={styles.menuItem}
            onClick={() => handleSelect("edit")}
          >
            <EditIcon />
            <span>Редактировать</span>
          </button>
          <button
            className={styles.menuItem}
            onClick={() => handleSelect("delete")}
          >
            <DeleteIcon />
            <span>Удалить</span>
          </button>
        </div>
      )}
    </div>
  );
};
