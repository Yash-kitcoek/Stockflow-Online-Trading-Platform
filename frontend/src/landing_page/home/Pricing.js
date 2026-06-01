import React from 'react';

function Pricing() {
    return ( 
        <div className="container py-5">
            <div className="row align-items-center">

                {/* Left Section */}
                <div className="col-lg-4 mb-4">
                    <h1 className="mb-3">Unbeatable pricing</h1>
                    <p className="text-muted mb-4">
                        We pioneered the concept of discount broking and price transparency in India. 
                        Flat fees and no hidden charges.
                    </p> 
                    <a href="#" className="text-decoration-none fw-semibold">
                        See pricing <i className="fa-solid fa-arrow-right ms-2"></i>
                    </a>
                </div>

                {/* Spacer */}
                <div className="col-lg-2 d-none d-lg-block"></div>

                {/* Right Section */}
                <div className="col-lg-6">
                    <div className="row text-center">

                        {/* Card 1 */}
                        <div className="col-md-4 mb-4">
                            <div className="p-4 border rounded h-100">
                                <h1 className="mb-2">₹0</h1>
                                <p className="mb-0 text-muted">
                                    Free account opening
                                </p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="col-md-4 mb-4">
                            <div className="p-4 border rounded h-100">
                                <h1 className="mb-2">₹0</h1>
                                <p className="mb-0 text-muted">
                                    Free equity delivery <br />
                                    & direct mutual funds
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="col-md-4 mb-4">
                            <div className="p-4 border rounded h-100">
                                <h1 className="mb-2">₹20</h1>
                                <p className="mb-0 text-muted">
                                    Intraday and F&O
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Pricing;