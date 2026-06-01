import React from "react";

function SupportHero() {
  return (
    <div style={{ backgroundColor: "#3b73b9" }}>
      <div className="container text-white p-5">

        {/* Top Bar */}
        <div className="d-flex justify-content-between mb-4">
          <h5>Support Portal</h5>
          <a href="#" className="text-white text-decoration-underline">
            Track Tickets
          </a>
        </div>

        {/* Main Section */}
        <div className="row align-items-center">

          {/* Left Section */}
          <div className="col-7">
            <h4 className="mb-3">
              Search for an answer or browse help topics to create a ticket
            </h4>

            {/* Search Box */}
            <input
              type="text"
              placeholder="Eg: how do i activate F&O, why is my order getting rejected..."
              className="form-control p-3 mb-3"
              style={{ maxWidth: "500px" }}
            />

            {/* Quick Links */}
            <div style={{ fontSize: "14px" }}>
              <a href="#" className="text-white me-3">Track account opening</a>
              <a href="#" className="text-white me-3">Track segment activation</a>
              <a href="#" className="text-white me-3">Intraday margins</a>
              <a href="#" className="text-white">Kite user manual</a>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-5">
            <h5 className="mb-3">Featured</h5>

            <ol style={{ lineHeight: "2" }}>
              <li>
                <a href="#" className="text-white text-decoration-underline">
                  Current Takeovers and Delisting – January 2024
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-underline">
                  Latest Intraday leverages – MIS & CO
                </a>
              </li>
            </ol>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SupportHero;