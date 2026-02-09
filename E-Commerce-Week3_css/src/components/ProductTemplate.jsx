import styles from "./ProductTemplate.module.css";

function ProductTemplate(){
    <div className={styles.display}>
        <div className={styles.card}>
           <h2>Product Title</h2>
              <img src={logo} alt={"Image"} />
              <p>{"Fetching Product from API"}</p>
              <p><b>Price : Rs. {"xxxxx"}</b></p>
        </div>

    </div>
}
export default ProductTemplate;