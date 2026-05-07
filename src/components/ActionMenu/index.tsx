import { useEffect, useRef, useState } from "react";
import { MenuIcon } from "../../shared/ui/icons/MenuIcon";
import styles from "./styles.module.scss";
import { EditIcon } from "../../shared/ui/icons/EditIcon";
import { DeleteIcon } from "../../shared/ui/icons/DeleteIcon";

export const ActionMenu = () => {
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
          <button className={styles.menuItem}>
            <EditIcon />
            <span>Редактировать</span>
          </button>
          <button className={styles.menuItem}>
            <DeleteIcon />
            <span>Удалить</span>
          </button>
        </div>
      )}
    </div>
  );
};
