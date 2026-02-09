import styles from "./Listout.module.css";

function Listout({ fd }) {
    return(
        <div className={styles.display}>
            {fd.map((item) => (
                <div key ={item.id} className={styles.card}>
                     <h3>{item.name}</h3>
                    <img src={item.image} alt={item.name} />
                   
                    <p>{item.description.substring(0, 80)}...</p>
                   <b>$ {item.price}</b>
                </div>
            ))}
        </div>
    )
}
    export default Listout;