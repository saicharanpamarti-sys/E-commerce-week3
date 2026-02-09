import styles from './Header.module.css';
import logo from '/images/logo.png';

function Header(){
    return(
        <div className={styles.header}>
            <img src={logo} alt="Logo" className={styles.logo} />
            KLU store
        </div>
    );
};
export default Header;