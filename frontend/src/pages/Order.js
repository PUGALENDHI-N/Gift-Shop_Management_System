import '../css/Order.css';
import { useNavigate } from "react-router-dom";

function Order() {
    const navigate = useNavigate();

    return (
        <>
            <div className="bg-img">
                <h1 className="title-1">GIFT SHOP MANAGEMENT SYSTEM</h1>
                <button
                    className="shop-btn"
                    onClick={() => navigate("/Shop")} >
                    SHOP NOW
                </button>
            </div>
        </>
    );
}

export default Order;
