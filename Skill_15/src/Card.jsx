function Card ({ children }) {
    return(
        <div className="border p-4 rounded-lg shadow-md bg-white">
            {children}
        </div>
    );
};
export default Card;
