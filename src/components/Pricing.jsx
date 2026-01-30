import React from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-regular-svg-icons';
import { faBoxOpen, faJetFighterUp  } from '@fortawesome/free-solid-svg-icons';

function Pricing() {
  return (
 <>
 <section>
    <div className="container py-5" id="pricing">
  <div className="text-center pt-5 scroll">
    <h1 className="text-primary-emphasis">Pricing</h1>
    <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
  </div>

   <div className="row row-cols-1 row-cols-md-3 g-0 mt-5 zoom2">
     <div className="col">
    <div className="card px-2 py-4 mt-4 rounded-4 border-0 text-center">
       <h4>Free Plan</h4>
       <div className="card-icon fs-2 mt-3 text-center"><FontAwesomeIcon icon={faBoxOpen} className="rounded-circle p-3 text-white bg-primary"  style={{backgroundColor: "#e1e8ee"}} /></div>
      <div className="card-body">
        <p className="text-secondary"><b className="fs-1 text-primary"><sup>$</sup>0</b>/ month</p>
        <ul className="lh-lg">
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Quam adipiscing vitae proin</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Nec feugiat nisl pretium</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Nulla at volutpat diam uteera</li>
          <li className="d-flex align-items-start gap-2 text-secondary">&#10007; <span className="text-decoration-line-through">Pharetra massa massa ultricies </span></li>
          <li className="d-flex align-items-start gap-2 text-secondary">&#10007; <span className="text-decoration-line-through">Massa ultricies mi quis hendrerit</span></li>
        </ul>
        <a href="#" className="btn btn-outline-secondary rounded-pill px-4 fs-5 pricing-btn my-2">Buy Now</a>

  </div>
    </div>
  </div>
    <div className="col ">
    <div className="card px-3 py-5 rounded-4 text-center border border-5 border-primary">
        <h4>Business Plan</h4>
      <div className="card-icon fs-2 mt-3 text-center"><FontAwesomeIcon icon={faJetFighterUp} className="rounded-circle p-3 text-white bg-primary"  style={{backgroundColor: "#e1e8ee"}} /></div>
      <div className="card-body">
        <p className="text-secondary"><b className="fs-1 text-primary"><sup>$</sup>29</b>/ month</p>
        <ul className="lh-lg">
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Quam adipiscing vitae proin</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Nec feugiat nisl pretium</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Nulla at volutpat diam uteera</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Pharetra massa massa ultricies</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Massa ultricies mi quis hendrerit</li>
        </ul>
        <a href="#" className="btn btn-outline-secondary rounded-pill px-4 fs-5 pricing-btn my-2">Buy Now</a>

     </div>
    </div>
  </div>
    <div className="col">
    <div className="card px-3 py-4 mt-4 rounded-4 border-0 text-center">
        <h4>Developer Plan</h4>
      <div className="card-icon fs-2 mt-3 text-center"><FontAwesomeIcon icon={faPaperPlane } className="rounded-circle p-3 text-white bg-primary"  style={{backgroundColor: "#e1e8ee"}} /></div>
      <div className="card-body">
        <p className="text-secondary"><b className="fs-1 text-primary"><sup>$</sup>49</b>/ month</p>
        <ul className="lh-lg">
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Quam adipiscing vitae proin</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Nec feugiat nisl pretium</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Nulla at volutpat diam uteera</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Pharetra massa massa ultricies</li>
          <li className="d-flex align-items-start gap-2"><span className="text-success fw-bolder">&#10003;</span> Massa ultricies mi quis hendrerit</li>
        </ul>
       <a href="#" className="btn btn-outline-secondary rounded-pill px-4 fs-5 pricing-btn my-2">Buy Now</a>
</div>
    </div>
  </div>
</div>

    </div>
 </section>
 </>
  );
}

export default Pricing;
