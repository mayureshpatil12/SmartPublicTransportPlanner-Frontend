import React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit
  } = useForm();

  const navigate = useNavigate();

  async function collectFormData(formData)
  {
    formData.role = "COMMUTER";

    const response = await fetch(
      "http://localhost:8080/api/v1/users",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(formData)
      }
    );

    const responseObject =
          await response.json();

    if(response.ok)
    {
      toast.success(
        "Registration Successful"
      );

      navigate("/login");
    }
    else
    {
      toast.error(
        responseObject.message
      );
    }
  }

  return (
    <div className="container mt-5">

      <div className="card shadow mx-auto"
           style={{maxWidth:"500px"}}>

        <div className="card-body">

          <h2 className="text-center mb-4">
            Register
          </h2>

          <form
            onSubmit={handleSubmit(
              collectFormData
            )}
          >

            <input
              className="form-control mb-3"
              placeholder="Full Name"
              {...register("name",
              {
                required:true,
                pattern:/^[A-Za-z ]+$/
              })}
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email"
              {...register("email",
              {
                required:true,
                pattern:/^[^\s@]+@[^\s@]+\.[^\s@]+$/
              })}
            />

            <input
              className="form-control mb-3"
              placeholder="Phone"
              {...register("phone",
              {required:true})}
            />

            <div className="input-group mb-3">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Password"
                {...register("password",
                {required:true})}
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"}></i>
              </button>
            </div>

            <button
              className="btn btn-primary w-100"
            >
              Register
            </button>

          </form>

          <div className="text-center mt-3">
            Already Registered ?
            <Link to="/login">
              Login
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
