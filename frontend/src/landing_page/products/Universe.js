import React from "react";

function Universe() {
  return (
    <div className="container my-5">
      <div className="row text-center justify-content-center">
        <h3>The Zerodha Universe</h3>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        {/* Column 1 */}
        <div className="col-md-4 col-12 p-4">
          <img
            src="Media/images/zerodhaFundhouse.png"
            alt="Universe"
            className="img-fluid mb-3"
            style={{ maxHeight: "50px" }}
          />
          <p className="mb-5">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>

          <img
            src="Media/images/streakLogo.png"
            alt="Universe"
            className="img-fluid mb-3"
            style={{ maxHeight: "50px" }}
          />
          <p>
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>

        {/* Column 2 */}
        <div className="col-md-4 col-12 p-4">
          <img
            src="Media/images/sensibullLogo.svg"
            alt="Universe"
            className="img-fluid mb-3"
            style={{ maxHeight: "50px" }}
          />
          <p className="mb-5">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>

          <img
            src="Media/images/smallcaseLogo.png"
            alt="Universe"
            className="img-fluid mb-3"
            style={{ maxHeight: "50px" }}
          />
          <p>
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>

        {/* Column 3 */}
        <div className="col-md-4 col-12 p-4">
          <img
            src="Media/images/tijori.svg"
            alt="Universe"
            className="img-fluid mb-3"
            style={{ maxHeight: "50px" }}
          />
          <p className="mb-5">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>

          <img
            src="Media/images/ditto-logo.png"
            alt="Universe"
            className="img-fluid mb-3"
            style={{ maxHeight: "50px" }}
          />
          <p>
            Personalized advice on life and health insurance. No spam and no
            mis-selling. Sign up for free
          </p>
        </div>
      </div>

      {/* Button Row */}
      <div className="row mt-5">
        <div className="col-12 text-center">
          <button className="btn btn-primary px-4 py-2">
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
}

export default Universe;
