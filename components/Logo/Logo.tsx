import Link from "next/link";
import Icon from "../ui/Icon/Icon";

type LogoProps = {
  width: number;
  height: number;
  className?: string;
  iconClassName?: string;
};

const Logo = ({ width, height, className, iconClassName }: LogoProps) => {
  return (
    <Link href="/" className={className} aria-label="Home">
      <Icon
        width={width}
        height={height}
        className={iconClassName}
        name="logo"
      />
    </Link>
  );
};

export default Logo;
