import styles from './Listout.module.css';


function Listout({ fd }) {
    return (
        <div className={styles.display}>
            {fd.map((item) => 
            <div key={item.id} className={styles.card}>
                <h2>{item.title}</h2>
                <img src={item.image} alt={item.title} className={styles.image} />
                <p>{item.description.substring(0, 100)}...</p>
                <p><b>Price : Rs. {item.price}</b></p>
            </div>
            )}
            </div>
    )
};
export default Listout;