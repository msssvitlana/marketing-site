import Button from "../ui/Button/Button";
import Icon from "../ui/Icon/Icon";
import styles from "./Menu.module.css";

type MenuCloseButtonProps = {
  onCloseMenu: () => void;
};

const MenuCloseButton = ({ onCloseMenu }: MenuCloseButtonProps) => {
  return (
    <Button
      type="button"
      aria-label="Close Menu"
      className={styles.menuBtn}
      onClick={onCloseMenu}
    >
      <Icon
        width={24}
        height={24}
        name="close"
        className={styles.menuBtnIcon}
      />
    </Button>
  );
};

export default MenuCloseButton;
