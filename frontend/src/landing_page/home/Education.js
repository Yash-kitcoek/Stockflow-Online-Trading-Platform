import React from 'react';

function Education() {
    return ( 
        <div className="container py-5">
            <div className="row align-items-center">

                {/* Left Section (Image) */}
                <div className="col-lg-6 mb-4 mb-lg-0 text-center">
                    <img 
                        src="Media/images/education.svg" 
                        alt="Education" 
                        className="img-fluid"
                    />
                </div>

                {/* Right Section (Content) */}
                <div className="col-lg-6">
                    <h2 className="mb-3">Free and open market education</h2>

                    <p className="text-muted mb-2">
                        Varsity, the largest online stock market education book in the world 
                        covering everything from the basics to advanced trading.
                    </p>

                    <a href="#" className="text-decoration-none fw-semibold d-inline-block mb-4">
                        Varsity <i className="fa-solid fa-arrow-right ms-2"></i>
                    </a>

                    <p className="text-muted mb-2">
                        TradingQ&A, the most active trading and investment community in India 
                        for all your market related queries.
                    </p>

                    <a href="#" className="text-decoration-none fw-semibold d-inline-block">
                        TradingQ&A <i className="fa-solid fa-arrow-right ms-2"></i>
                    </a>
                </div>

            </div>
        </div>
    );
}

export default Education;