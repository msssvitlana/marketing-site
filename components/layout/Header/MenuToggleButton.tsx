import Button from "@/components/ui/Button/Button";
import styles from "./Header.module.css";
import Icon from "@/components/ui/Icon/Icon";

type MenuToggleButtonProps = {
  onClick: () => void;
};

const MenuToggleButton = ({ onClick }: MenuToggleButtonProps) => {
  return (
    <Button
      onClick={onClick}
      aria-label="Open Menu"
      className={styles.headerMenuBtn}
      type="button"
    >
      <Icon
        width={24}
        height={24}
        name="menu"
        className={styles.headerMenuIcon}
      />
    </Button>
  );
};

export default MenuToggleButton;
