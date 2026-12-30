import './OrderCard.css'
function OrderCard(){
    return(
    <div className="order-card">

        <div className="card-header">
            <div className="customer-info">
            <div className="name-status">
                <h2>Efe</h2>
                <span id="status">● Ready</span>
            </div>

            {/* <span className="order-time">◷ 22 min ago</span> */}
            </div>

            <button className="call-btn" aria-label="Call customer">
            ☎
            </button>
        </div>

        <div className="delivery-info">
            <span className="delivery-icon">🛵</span>
            <span>Delivery · UNIBEN · Main Gate</span>
        </div>

        <div className="divider"></div>

        <div className="order-item">
            3× Regular Beef (Burger)
        </div>

        <div className="divider"></div>

        <div className="payment-info">
            <div className="price">
                <strong>₦10,500</strong>
                <span>+ ₦1,000 delivery</span>
            </div>
            <span className="paid-badge">✓ Paid</span>
        </div>

        <button className="delivery-btn">
        <span>♧</span>
        Out for delivery
        </button>

    </div>
    )
}

export default OrderCard