import React from "react";

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-5 mt-5">

        {/* Heading */}
        <h1 className="fs-3 mb-5">
          To create a ticket, select a relevant topic
        </h1>

        {/* Column 1 */}
        <div className="col-4">
          <h5>
            <i className="fa fa-plus-circle me-2"></i>
            Account Opening
          </h5>

          <div className="mt-3" style={{ lineHeight: "2.2" }}>
            <a href="#" className="d-block text-decoration-none">Online Account Opening</a>
            <a href="#" className="d-block text-decoration-none">Offline Account Opening</a>
            <a href="#" className="d-block text-decoration-none">Company, Partnership and HUF Account</a>
            <a href="#" className="d-block text-decoration-none">Opening</a>
            <a href="#" className="d-block text-decoration-none">NRI Account Opening</a>
            <a href="#" className="d-block text-decoration-none">Charges at Zerodha</a>
            <a href="#" className="d-block text-decoration-none">Zerodha IDFC FIRST Bank 3-in-1 Account</a>
            <a href="#" className="d-block text-decoration-none">Getting Started</a>
          </div>
        </div>

        {/* Column 2 */}
        <div className="col-4">
          <h5>
            <i className="fa fa-user me-2"></i>
            Your Zerodha Account
          </h5>

          <div className="mt-3" style={{ lineHeight: "2.2" }}>
            <a href="#" className="d-block text-decoration-none">Login Credentials</a>
            <a href="#" className="d-block text-decoration-none">Account Modification and Segment Addition</a>
            <a href="#" className="d-block text-decoration-none">DP ID and bank details</a>
            <a href="#" className="d-block text-decoration-none">Your Profile</a>
            <a href="#" className="d-block text-decoration-none">Transfer and conversion of shares</a>
          </div>
        </div>

        {/* Column 3 */}
        <div className="col-4">
          <h5>
            <i className="fa fa-bar-chart me-2"></i>
            Your Zerodha Account
          </h5>

          <div className="mt-3" style={{ lineHeight: "2.2" }}>
            <a href="#" className="d-block text-decoration-none">Margin/leverage, Product and Order types</a>
            <a href="#" className="d-block text-decoration-none">Kite Web and Mobile</a>
            <a href="#" className="d-block text-decoration-none">Trading FAQs</a>
            <a href="#" className="d-block text-decoration-none">Corporate Actions</a>
            <a href="#" className="d-block text-decoration-none">Sentinel</a>
            <a href="#" className="d-block text-decoration-none">Kite API</a>
            <a href="#" className="d-block text-decoration-none">Pi and other platform</a>
            <a href="#" className="d-block text-decoration-none">Stockreports+</a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CreateTicket;