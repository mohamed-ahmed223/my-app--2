import React from 'react';
import Child from '../child/Child';

function Parent() {
  return (
    <>
      <nav className="navbar navbar-expand-lg fixed-top py-4 bg-dark">
        <div className="container">
          <a className="navbar-brand text-white text-uppercase fw-bolder fs-2" href="/">
            Start Framework
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item me-3">
                <a className="nav-link text-white fw-bold" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item me-3">
                <a className="nav-link text-white fw-bold" href="#portfolio">
                  Portfolio
                </a>
              </li>
              <li className="nav-item me-3">
                <a className="nav-link text-white fw-bold" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div style={{ marginTop: '100px', minHeight: '80vh' }}>
        <Child />
      </div>

      <footer className="bg-dark text-white mt-5">
        <div className="container py-5">
          <div className="row text-center">
            <div className="col-md-4">
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            <div className="col-md-4">
              <h3>AROUND THE WEB</h3>
              <div>
                <i className="fa-brands fa-facebook mx-2"></i>
                <i className="fa-brands fa-twitter mx-2"></i>
                <i className="fa-brands fa-linkedin mx-2"></i>
                <i className="fa-solid fa-globe mx-2"></i>
              </div>
            </div>

            <div className="col-md-4">
              <h3>ABOUT FREELANCER</h3>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by Route
              </p>
            </div>
          </div>
        </div>

        <div className="text-center py-3 bg-secondary">
          Copyright © Your Website 2021
        </div>
      </footer>
    </>
  );
}

export default Parent;
