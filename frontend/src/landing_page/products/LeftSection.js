import React from "react";

function LeftSection() {
  return (
    <div className="container my-5">

      {/* Section 1 */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6 col-12 p-5">
          <img src="media/images/kite.png" alt="StockFlow" className="img-fluid" />
        </div>

        <div className="col-md-6 col-12 p-5">
          <h3 className="mb-2">Kite</h3>
          <p className="mt-3">
            Our ultra-fast flagship trading platform with streaming market data,
            advanced charts, an elegant UI, and more.
          </p>

          <div className="mt-3">
            <a href="#" className="me-3" style={{ textDecoration: "none" }}>
              Try demo →
            </a>
            <a href="#" style={{ textDecoration: "none" }}>
              Learn more →
            </a>
          </div>

          <div className="mt-3">
            <a href="#" style={{ textDecoration: "none" }}>
              <img src="media/images/googlePlayBadge.svg" alt="Google Play" className="img-fluid me-3" />
            </a>
            <a href="#" style={{ textDecoration: "none" }}>
              <img src="media/images/appstoreBadge.svg" alt="App Store" className="img-fluid" />
            </a>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6 col-12 p-5">
          <h2>Console</h2>
          <p className="mt-3">
            The central dashboard for your account. Gain insights into your
            trades and investments with in-depth reports and visualisations.
          </p>

          <a href="#" style={{ textDecoration: "none" }}>
            Learn more →
          </a>
        </div>

        <div className="col-md-6 col-12 p-5">
          <img src="media/images/console.png" alt="Console" className="img-fluid" />
        </div>
      </div>

      {/* Section 3 */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6 col-12 p-5">
          <img src="media/images/coin.png" alt="StockFlow" className="img-fluid" />
        </div>

        <div className="col-md-6 col-12 p-5">
          <h3 className="mb-2">Coin</h3>
          <p className="mt-3">
            Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices.
          </p>

          <div className="mt-3">
            <a href="#" className="me-3" style={{ textDecoration: "none" }}>
              coin →
            </a>
          </div>

          <div className="mt-3">
            <a href="#" style={{ textDecoration: "none" }}>
              <img src="media/images/googlePlayBadge.svg" alt="Google Play" className="img-fluid me-3" />
            </a>
            <a href="#" style={{ textDecoration: "none" }}>
              <img src="media/images/appstoreBadge.svg" alt="App Store" className="img-fluid" />
            </a>
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6 col-12 p-5">
          <h2>Kite Connect API</h2>
          <p className="mt-3">
            Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.
          </p>

          <a href="#" style={{ textDecoration: "none" }}>
            Kite Connect →
          </a>
        </div>

        <div className="col-md-6 col-12 p-5">
          <img src="Media/images/kiteconnect.png" alt="Kite Connect" className="img-fluid" />
        </div>
      </div>

      {/* Section 5 */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6 col-12 p-5">
          <img src="media/images/varsity-products.svg" alt="StockFlow" className="img-fluid" />
        </div>

        <div className="col-md-6 col-12 p-5">
          <h3 className="mb-2">Varsity mobile</h3>
          <p className="mt-3">
            An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.
          </p>

          <div className="mt-3">
            <a href="#" className="me-3" style={{ textDecoration: "none" }}>
              coin →
            </a>
          </div>

          <div className="mt-3">
            <a href="#" style={{ textDecoration: "none" }}>
              <img src="media/images/googlePlayBadge.svg" alt="Google Play" className="img-fluid me-3" />
            </a>
            <a href="#" style={{ textDecoration: "none" }}>
              <img src="media/images/appstoreBadge.svg" alt="App Store" className="img-fluid" />
            </a>
          </div>
        </div>
      </div>

      {/* CENTERED LAST LINE */}
      <div className="row mt-5">
        <div className="col-12 text-center">
          <p>
            Want to know more about our technology stack? Check out the{" "}
            <a
              href="https://stockflow.tech"
              style={{ textDecoration: "none" }}
              target="_blank"
              rel="noopener noreferrer"
            >
              StockFlow.tech
            </a>{" "}
            blog.
          </p>
        </div>
      </div>

    </div>
  );
}

export default LeftSection;