import React from "react";
import { Outlet } from "react-router-dom";
import UserNavbar from "./navbar/UserNavbar";
import logo from "../assets/yatrasetu-logo.svg";

export default function UserHome() {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <UserNavbar />

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="bg-dark text-white pt-5 pb-4 mt-5">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-4">
              <div className="d-flex align-items-center mb-3">
                <img
                  src={logo}
                  alt="YatraSetu"
                  className="me-2"
                  style={{ width:"44px", height:"44px" }}
                />
                <h4 className="fw-bold mb-0">YatraSetu</h4>
              </div>

              <p className="text-white-50 mb-0">
                YatraSetu is a smart public transport booking platform built for simple route discovery, seat booking, trip tracking, and commuter support.
              </p>
            </div>

            <div className="col-sm-6 col-lg-2">
              <h6 className="fw-bold text-warning">Explore</h6>
              <p className="mb-2 text-white-50">Routes</p>
              <p className="mb-2 text-white-50">Bookings</p>
              <p className="mb-0 text-white-50">Reports</p>
            </div>

            <div className="col-sm-6 col-lg-3">
              <h6 className="fw-bold text-warning">Contact</h6>
              <p className="mb-2 text-white-50">support@yatrasetu.example</p>
              <p className="mb-2 text-white-50">Mumbai, Maharashtra</p>
              <p className="mb-0 text-white-50">Everyday 8 AM - 10 PM</p>
            </div>

            <div className="col-lg-3">
              <h6 className="fw-bold text-warning">Connect</h6>
              <div className="d-flex gap-2">
                <button className="btn btn-outline-light btn-sm rounded-circle" type="button">
                  <i className="bi bi-instagram"></i>
                </button>
                <button className="btn btn-outline-light btn-sm rounded-circle" type="button">
                  <i className="bi bi-facebook"></i>
                </button>
                <button className="btn btn-outline-light btn-sm rounded-circle" type="button">
                  <i className="bi bi-twitter-x"></i>
                </button>
                <button className="btn btn-outline-light btn-sm rounded-circle" type="button">
                  <i className="bi bi-linkedin"></i>
                </button>
              </div>
            </div>
          </div>

          <hr className="border-secondary my-4" />

          <div className="d-flex flex-column flex-md-row justify-content-between text-white-50 small">
            <span>2026 YatraSetu. All rights reserved.</span>
            <span>Privacy Policy | Terms | Help Center</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
