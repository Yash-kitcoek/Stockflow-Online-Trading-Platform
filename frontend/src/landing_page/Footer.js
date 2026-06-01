import React from "react";

function Footer() {
  return (
    <footer style={{backgroundColor: "rgb(250,250,250)"}}>
    <div className="container border-top mt-5 pt-4">
      
      
      {/* Top Section */}
      <div className="row mt-4">
        
        {/* Logo */}
        <div className="col-md-3 mb-4">
          <img 
            src="media/images/logo.jpg" 
            alt="logo" 
            style={{ width: "60%" }} 
          />
          <p className="mt-3 text-muted small">
            &copy; 2010 - 2026, Zerodha Broking Ltd.
            <br />
            All rights reserved.
          </p>
        </div>

        {/* Company */}
        <div className="col-md-3 mb-4">
          <p className="fw-bold">Company</p>
          <div className="d-flex flex-column gap-1">
            <a href="#">Open demat account</a>
            <a href="#">Minor demat account</a>
            <a href="#">NRI demat account</a>
            <a href="#">HUF demat account</a>
            <a href="#">Commodity</a>
            <a href="#">Dematerialisation</a>
            <a href="#">Fund</a>
            <a href="#">MTF</a>
          </div>
        </div>

        {/* Support */}
        <div className="col-md-3 mb-4">
          <p className="fw-bold">Support</p>
          <div className="d-flex flex-column gap-1">
            <a href="#">Contact us</a>
            <a href="#">Support portal</a>
            <a href="#">How to file a complaint</a>
            <a href="#">Status of your complaints</a>
            <a href="#">Bulletin</a>
            <a href="#">Fund Circular</a>
            <a href="#">Z-Connect blog</a>
            <a href="#">Downloads</a>
          </div>
        </div>

        {/* Account */}
        <div className="col-md-3 mb-4">
          <p className="fw-bold">Account</p>
          <div className="d-flex flex-column gap-1">
            <a href="#">Open an account</a>
            <a href="#">Fund Transfer</a>
            <a href="#">60 day challenge</a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Section */}
      <div 
        className="mt-5 text-muted" 
        style={{ fontSize: "14px", lineHeight: "1.6" }}
      >
        <p>
          Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 
          CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 
          Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, 
          J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities 
          broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully 
          read the Risk Disclosure Document as prescribed by SEBI | ICF
        </p>

        <p>
          Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing 
          complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, 
          Speedy redressal of the grievances
        </p>

        <p>Smart Online Dispute Resolution | Grievances Redressal Mechanism</p>

        <p>
          Investments in securities market are subject to market risks; read all the related documents carefully 
          before investing.
        </p>

        <p>
          Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge 
          in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock 
          broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile 
          number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement 
          issued by NSDL/CDSL every month.
        </p>

        <p>
          India's largest broker based on networth as per NSE. NSE broker factsheet
        </p>

        <p>
          "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock 
          brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end 
          of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities 
          markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you 
          need not undergo the same process again when you approach another intermediary." Dear Investor, if you 
          are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and 
          sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non 
          allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not 
          authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and 
          offering such services, please create a ticket here.
        </p>

        <p>
          *Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | 
          IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange 
          investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.
        </p>

        <p>
          Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded 
          products. These are offered through Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI 
          Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising 
          with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor 
          Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are regulated by the Reserve Bank of 
          India (RBI).
        </p>

        <p>
          NSE BSE MCX Terms & conditions Policies & procedures Privacy policy Disclosure For investor's attention 
          Investor charter
        </p>
      </div>
    </div>
  </footer>
  );
}

export default Footer;