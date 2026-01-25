/* eslint-disable */
import React from "react";
import { Link } from "react-router-dom";
import Logo from "assets/img/logo-hompimpa.png";    

export default function Sidebar() {
  const [collapseShow, setCollapseShow] = React.useState("hidden");

  return (
    <>
      <nav className="md:left-0 md:block md:fixed md:top-0 md:bottom-0 md:overflow-y-auto md:flex-row md:flex-nowrap md:overflow-hidden shadow-xl bg-white flex flex-wrap items-center justify-between relative md:w-64 z-10 py-4 px-6">
        <div className="md:flex-col md:items-stretch md:min-h-full md:flex-nowrap px-0 flex flex-wrap items-center justify-between w-full mx-auto">

          {/* Toggle (Mobile) */}
          <button
            className="cursor-pointer text-black opacity-50 md:hidden px-3 py-1 text-xl bg-transparent"
            type="button"
            onClick={() => setCollapseShow("bg-white m-2 py-3 px-6")}
          >
            <i className="fas fa-bars"></i>
          </button>

          {/* Brand */}
          {/* Brand */}
<Link
  to="/admin/dashboard"
  className="md:flex items-center gap-3 text-blueGray-700 px-4 py-4"
>
  <img
    src={Logo}
    alt="Hompimpa Logo"
    className="h-8 w-8 object-contain"
  />
  <span className="font-bold text-sm uppercase tracking-wide">
    Hompimpa
  </span>
</Link>

          {/* Collapse */}
          <div
            className={
              "md:flex md:flex-col md:items-stretch md:opacity-100 md:relative md:mt-4 absolute top-0 left-0 right-0 z-40 overflow-y-auto overflow-x-hidden h-auto items-center flex-1 rounded " +
              collapseShow
            }
          >
            {/* Close button mobile */}
            <div className="md:hidden flex justify-end">
              <button
                type="button"
                className="cursor-pointer text-black opacity-50 px-3 py-1 text-xl"
                onClick={() => setCollapseShow("hidden")}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            {/* MAIN MENU */}
            <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold pt-4 pb-2">
              Menu Utama
            </h6>

            <ul className="md:flex-col md:min-w-full flex flex-col list-none">

              <li className="items-center">
                <Link
                  to="/admin/dashboard"
                  className="text-xs uppercase py-3 font-bold block text-blueGray-700 hover:text-lightBlue-500"
                >
                  <i className="fas fa-chart-bar mr-2 text-sm"></i>
                  Dashboard
                </Link>
              </li>

              <li className="items-center">
                <Link
                  to="/admin/pasien-register"
                  className="text-xs uppercase py-3 font-bold block text-blueGray-700 hover:text-lightBlue-500"
                >
                  <i className="fas fa-user-plus mr-2 text-sm"></i>
                  Pendaftaran Pasien
                </Link>
              </li>

              <li className="items-center">
                <Link
                  to="/admin/biometric-scan"
                  className="text-xs uppercase py-3 font-bold block text-blueGray-700 hover:text-lightBlue-500"
                >
                  <i className="fas fa-fingerprint mr-2 text-sm"></i>
                  Scan Biometrik
                </Link>
              </li>

              <li className="items-center">
                <Link
                  to="/admin/pasien-data"
                  className="text-xs uppercase py-3 font-bold block text-blueGray-700 hover:text-lightBlue-500"
                >
                  <i className="fas fa-notes-medical mr-2 text-sm"></i>
                  Data Pasien
                </Link>
              </li>

            </ul>

            <hr className="my-4" />

            {/* SETTINGS */}
            <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold pt-1 pb-2">
              Sistem
            </h6>

            <ul className="md:flex-col md:min-w-full flex flex-col list-none">
              <li className="items-center">
                <Link
                  to="/admin/settings"
                  className="text-xs uppercase py-3 font-bold block text-blueGray-700 hover:text-lightBlue-500"
                >
                  <i className="fas fa-cogs mr-2 text-sm"></i>
                  Pengaturan
                </Link>
              </li>
            </ul>

          </div>
        </div>
      </nav>
    </>
  );
}
