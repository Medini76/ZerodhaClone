import React from "react";

function Brokerge() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center border-top">
        <div className="col-8 p-4">
            <a href="" style={{textDecoration:"none"}
            }>
                <h3 className="fs-5">Brokerage Calculator</h3></a>
                 <ul style={{textAlign:"left",lineHeight:"2.5"}} className=" text-muted p-4">
                    <li>Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including auto square off orders.</li>
                    <li>Stamp charges by the Government of India as per the Indian Stamp Act of 1899 for transacting in instruments on the stock exchanges and depositories.</li>
                    <li>If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</li>
                    <li>Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges + transaction charges)</li>
                    <li>Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</li>
                    <li>₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity</li>
                    <li>First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.</li>
                    <li>Interest is levied at 18% a year or 0.05% per day on the debit balance in your trading account</li>
                    <li>₹9 + GST (Not levied on transfers done via UPI)</li>
                 </ul>
        </div>
        <div className="col-4 p-4">
             <a href="" style={{textDecoration:"none"}
            }>
                <h3 className="fs-5">Pricing</h3></a>
        </div>
      </div>
    </div>
  );
}

export default Brokerge;
