import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function UserProfile() {
  const { register, handleSubmit, reset } = useForm();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");
  const isAdmin = role === "ADMIN";

  async function fetchUser() {
    if (!userId) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    if (isAdmin) {
      let adminUser = {
        userId: 0,
        name: "Mayuresh Admin",
        email: "mayureshpatil1@gmail.com",
        phone: "Admin account",
        role: "ADMIN"
      };

      setUser(adminUser);
      reset(adminUser);
      return;
    }

    let response = await fetch(`http://localhost:8080/api/v1/users/${userId}`);
    let responseObject = await response.json();

    if (response.ok) {
      setUser(responseObject.data);
      reset(responseObject.data);
    } else {
      toast.error(responseObject.message);
      navigate("/login");
    }
  }

  async function updateUser(formData) {
    if (isAdmin) {
      toast.info("Admin profile is fixed from login details");
      return;
    }

    let response = await fetch(`http://localhost:8080/api/v1/users/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      toast.success("Profile updated");
      fetchUser();
    } else {
      toast.error("Profile not updated");
    }
  }

  async function updateImage(event) {
    if (isAdmin) {
      toast.info("Admin profile image is not required");
      return;
    }

    let image = event.target.files[0];
    if (!image) return;

    let formData = new FormData();
    formData.append("profileImage", image);

    let response = await fetch(`http://localhost:8080/api/v1/users/${userId}/profile-image`, {
      method: "PUT",
      body: formData
    });

    if (response.ok) {
      toast.success("Profile image updated");
      fetchUser();
    } else {
      toast.error("Image not updated");
    }
  }

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!user) {
    return <h3 className="text-center mt-4">Loading profile...</h3>;
  }

  return (
    <div className="container py-5" style={{ maxWidth: "800px" }}>
      <div className="card shadow border-0">
        <div className="card-header bg-dark text-white">
          <h3 className="mb-0">My Profile</h3>
        </div>
        <div className="card-body">
          <div className="text-center mb-4">
            {user.profileImageName ? (
              <img
                src={`http://localhost:8080/profile-images/${user.profileImageName}`}
                alt="Profile"
                className="rounded-circle border"
                style={{ width: "120px", height: "120px", objectFit: "cover" }}
              />
            ) : (
              <div className="bg-light border rounded-circle mx-auto d-flex align-items-center justify-content-center" style={{ width: "120px", height: "120px" }}>
                <i className="bi bi-person-fill fs-1 text-secondary"></i>
              </div>
            )}

            {!isAdmin && (
              <input type="file" className="form-control mt-3" onChange={updateImage} />
            )}
          </div>

          <form onSubmit={handleSubmit(updateUser)}>
            <label className="form-label fw-semibold">Name</label>
            <input className="form-control mb-3" disabled={isAdmin} {...register("name", { required: true })} />

            <label className="form-label fw-semibold">Email</label>
            <input type="email" className="form-control mb-3" disabled={isAdmin} {...register("email", { required: true })} />

            <label className="form-label fw-semibold">Phone</label>
            <input className="form-control mb-3" disabled={isAdmin} {...register("phone", { required: true })} />

            {!isAdmin && (
              <button className="btn btn-warning w-100 fw-semibold">Update Profile</button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
