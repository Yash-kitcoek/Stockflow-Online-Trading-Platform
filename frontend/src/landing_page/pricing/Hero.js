import React from "react";

function Hero() {
  return (
    <div className="container">

      {/* Header Section */}
      <div className="row text-center justify-content-center my-5 border-bottom">
        <h2>Charges</h2>
        <p className="text-muted fs-5 mt">List of all charges and taxes</p>
      </div>

      {/* Cards Section */}
      <div className="row text-center">

        {/* Card 1 */}
        <div className="col-4 p-4">
          <img
            src="Media/images/pricing0.svg"
            alt="Free equity delivery"
            className="img-fluid"
          />
          <h3>Free equity delivery</h3>
          <p>
            All equity delivery investments (NSE, BSE) are absolutely free — ₹ 0 brokerage.
          </p>
        </div>

        {/* Card 2 */}
        <div className="col-4 p-4">
          <img
            src="Media/images/intradayTrades.svg"
            alt="Intraday trades"
            className="img-fluid"
          />
          <h3>Intraday and F&O trades</h3>
          <p>
            Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades
            across equity, currency, and commodity trades. Flat ₹20 on all option trades.
          </p>
        </div>

        {/* Card 3 */}
        <div className="col-4 p-4">
          <img
            src="Media/images/pricing0.svg"
            alt="Free mutual funds"
            className="img-fluid"
          />
          <h3>Free direct MF</h3>
          <p>
            All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Hero;