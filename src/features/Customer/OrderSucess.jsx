import useMenu from '../../hooks/useMenu.js'
import './OrderSucess.css'
function OrderSucess(){
  const menu = Object.entries(useMenu());
  
  return (
    <div>
      <div className="screen">

    <main>
      <section className="intro" aria-labelledby="confirmation-title">
        <img className="hero" src="/assets/shawarmaSmiles.png" alt=""
             width="160" height="160"/>
        <h1 id="confirmation-title">You’re all set!</h1>
        <p>Your order is confirmed and sent to the kitchen.</p>
      </section>

      <section className="summary" aria-labelledby="summary-title">
        <h2 id="summary-title">Quick Summary</h2>
        <ul className="items">
          <li>
            <span className="qty pink" aria-label="Quantity: 2">2×</span>
            <div className="item-name">
              Double Decker
              <span className="modifier">Extra cheese</span>
            </div>
          </li>
          <li>
            <span className="qty" aria-label="Quantity: 1">1×</span>
            <div className="item-name">Turkey and chips</div>
          </li>
        </ul>

        {/* <div className="status">
          <span className="status-icon" aria-hidden="true">!</span>
          <dl>
            <dt>Payment Status</dt>
            <dd>Payment Pending Verification</dd>
          </dl>
        </div> */}

        <dl className="total">
          <dt>Total Paid</dt>
          <dd>₦17,500</dd>
        </dl>
      </section>

      <div className="actions">
        <a className="pill receipt" href="/orders/receipt">
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6m-6 4h6"/>
          </svg>
          View Receipt
        </a>

        {/* <div className="proof-picker">
          <input id="payment-proof" type="file"
                 accept="image/*,application/pdf"/>
          <label className="pill proof" for="payment-proof">
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 3h8l4 4v14H6zM14 3v5h4M12 17v-6m-3 3 3-3 3 3"/>
            </svg>
            Upload Payment Proof
          </label>
          <output id="proof-name" for="payment-proof" aria-live="polite"></output>
        </div> */}

        <a className="pill back" href="/menu">Back to Menu</a>
      </div>
    </main>

  </div>
      
    </div>
  )
}

export default OrderSucess