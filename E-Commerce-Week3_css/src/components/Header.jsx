import styles from "./Header.module.css";
import logo from "/images/logo.png";

function Header() {
    return(
        <div className={styles.header}>
            <img src={logo} alt="logo" className={styles.logo}/>
            KLU Store
        </div>
    );
}
export default Header;