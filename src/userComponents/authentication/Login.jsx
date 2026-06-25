import React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit
  } = useForm();

  const navigate = useNavigate();

  async function loginUser(formData)
  {
    try
    {
      const response = await fetch(
        `http://localhost:8080/api/v1/login?username=${encodeURIComponent(formData.username)}&password=${encodeURIComponent(formData.password)}`,
        {
          method:"POST"
        }
      );

      const responseObject =
            await response.json();

      if(response.ok)
      {
        const user =
              responseObject.data;

        localStorage.setItem(
          "userId",
          user.userId
        );

        localStorage.setItem(
          "role",
          user.role
        );

        localStorage.setItem(
          "email",
          user.email
        );

        localStorage.setItem(
          "name",
          user.name
        );

        toast.success(
          "Login Successful"
        );

        if(user.role === "ADMIN")
        {
          navigate("/admin");
        }
        else
        {
          navigate("/");
        }
      }
      else
      {
        toast.error(
          responseObject.message
        );
      }
    }
    catch(error)
    {
      toast.error(
        "Unable to connect to server"
      );
    }
  }

  return (

    <div className="container mt-5">

      <div
        className="card shadow mx-auto border-0"
        style={{ maxWidth:"500px" }}
      >

        <div className="card-body p-4">

          <h2 className="text-center mb-4">
            Login
          </h2>

          <form
            onSubmit={handleSubmit(
              loginUser
            )}
          >

            <input
              className="form-control mb-3"
              placeholder="Email"
              {...register(
                "username",
                {
                  required:true
                }
              )}
            />

            <div className="input-group mb-3">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Password"
                {...register(
                  "password",
                  {
                    required:true
                  }
                )}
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
              className="btn btn-success w-100"
            >
              Login
            </button>

          </form>

          <div className="text-center mt-3">

            New User ?

            <Link
              to="/register"
              className="ms-2"
            >
              Register
            </Link>

          </div>

        </div>

      </div>

    </div>

  );
}
