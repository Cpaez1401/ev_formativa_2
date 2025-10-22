import React from "react";

function Banner() {
    return(
        <div className="row mt-3">
            <div className="col-lg-12">
                <img src="assets/images/tech-banner.jpg" className="img-fluid" alt="Banner Principal"
                style={{ height: "400px", objectFit: "cover" }}/>
                
            </div>
        </div>
    );
}

export default Banner;