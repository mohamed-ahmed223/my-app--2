import React from 'react';

function Child() {
  return (
    <>
      <section
        id="about"
        className="d-flex align-items-center justify-content-center text-white"
        style={{ backgroundColor: '#343a40', minHeight: '60vh' }}
      >
        <div className="container text-center">
          <h2 className="text-uppercase mb-3 fs-1 fw-bolder">
            About Component
          </h2>

          <div className="d-flex align-items-center justify-content-center mb-4">
            <div className="bg-white" style={{ height: '4px', width: '80px' }}></div>
            <i className="fa-solid fa-star mx-3"></i>
            <div className="bg-white" style={{ height: '4px', width: '80px' }}></div>
          </div>

          <div className="row px-5">
            <div className="col-md-6">
              <p>
                Freelancer is a free bootstrap theme created by Route. The download
                includes the complete source files including HTML, CSS, and
                JavaScript as well as optional SASS stylesheets.
              </p>
            </div>
            <div className="col-md-6">
              <p>
                Freelancer is a free bootstrap theme created by Route. The download
                includes the complete source files including HTML, CSS, and
                JavaScript as well as optional SASS stylesheets.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Child;
