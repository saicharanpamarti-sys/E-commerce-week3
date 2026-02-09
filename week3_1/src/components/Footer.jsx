import styles from './Footer.module.css';
function Footer(){
    return(
        <div className={styles.footer}>
            <a href="#" className="fa fa-facebook"></a>
            <a href="#" className="fa fa-twitter"></a>
            <a href="#" className="fa fa-instagram"></a>
            <a href="#" className="fa fa-linkedin"></a>
            <a href="#" className="fa fa-youtube"></a>
            <a href="#" className="fa fa-google"></a>
        </div>
    );
};
export default Footer;