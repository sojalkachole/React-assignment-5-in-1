import React, { useState } from "react";

import samsung from "../assets/samsung.png";
import kia from "../assets/kia.png";
import lenovo from "../assets/lenovo.jpg";
import nokia from "../assets/nokia.png";
import blackrock from "../assets/blackrock.jpg";

function Userprofile() {

  const companies = {
    samsung: {
      name: "Samsung",
      role: "Mobile Brand",
      country: "South Korea",
      logo: samsung
    },

    kia: {
      name: "Kia",
      role: "Car Brand",
      country: "South Korea",
      logo: kia
    },

    lenovo: {
      name: "Lenovo",
      role: "Laptop Brand",
      country: "China",
      logo: lenovo
    },

    nokia: {
      name: "Nokia",
      role: "Telecommunication",
      country: "Finland",
      logo: nokia
    },

    blackrock: {
      name: "BlackRock",
      role: "Investment Company",
      country: "USA",
      logo: blackrock
    }
  };

  const [company, setCompany] = useState(null);

  return (
    <>
      <div className="container project">
        <div style={{ margin: "20px", marginTop: "50px" }}>

          <h2>Company Details</h2>

          <button onClick={() => setCompany(companies.samsung)}>
            Samsung
          </button>

          <button
            onClick={() => setCompany(companies.kia)}
            style={{ marginLeft: "10px" }}
          >
            Kia
          </button>

          <button
            onClick={() => setCompany(companies.lenovo)}
            style={{ marginLeft: "10px" }}
          >
            Lenovo
          </button>

          <button
            onClick={() => setCompany(companies.nokia)}
            style={{ marginLeft: "10px" }}
          >
            Nokia
          </button>

          <button
            onClick={() => setCompany(companies.blackrock)}
            style={{ marginLeft: "10px" }}
          >
            BlackRock
          </button>

          {company && (
            <div
              style={{
                border: "1px solid white",
                padding: "15px",
                marginTop: "20px",
                margin: "20px auto",
                borderRadius: "10px",
                background: "#334155",
                textAlign: "center"
              }}
            >
              <img
                src={company.logo}
                alt={company.name}
                width="180"
                height="180"
                style={{
                  borderRadius: "12px",
                  marginBottom: "15px",
                  objectFit: "cover"
                }}
              />

              <h3>Company Details</h3>

              <p><strong>Name:</strong> {company.name}</p>

              <p><strong>Role:</strong> {company.role}</p>

              <p><strong>Country:</strong> {company.country}</p>
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default Userprofile;