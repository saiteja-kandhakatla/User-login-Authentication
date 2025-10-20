import axios from "axios";
import { useForm } from "react-hook-form";

function SignUp() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    console.log("Form Submitted:", data);

    axios
      .post("http://localhost:3000/user/signup", data)
      .then((response) => {
        const { data } = response;
        const { message, status } = data;
        if (message === "User already exists") {
          alert("User already exists, please login instead.");
          return;
        } else if (message === "User created successfully") {
          alert("User created successfully, please login.");
          //use naviagte to redirect to login page
          navigate("/login");
          return;
          // console.log(response.data)
        }
      })
      .catch((error) => console.error(error));

    reset(); // Reset the form
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Signup</h2>
      <div
        className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="col-md-6">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="border p-4 rounded shadow-sm"
          >
            {/* Name */}
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                {...register("name", { required: "Name is required" })}
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
              />
              {errors.name && (
                <div className="invalid-feedback">{errors.name.message}</div>
              )}
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Enter a valid email",
                  },
                })}
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email.message}</div>
              )}
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum length is 6 characters",
                  },
                })}
                type="password"
                className={`form-control ${
                  errors.password ? "is-invalid" : ""
                }`}
              />
              {errors.password && (
                <div className="invalid-feedback">
                  {errors.password.message}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
                type="password"
                className={`form-control ${
                  errors.confirmPassword ? "is-invalid" : ""
                }`}
              />
              {errors.confirmPassword && (
                <div className="invalid-feedback">
                  {errors.confirmPassword.message}
                </div>
              )}
            </div>

            {/* Age */}
            <div className="mb-3">
              <label className="form-label">Age</label>
              <input
                {...register("age", {
                  required: "Age is required",
                  min: {
                    value: 18,
                    message: "Minimum age is 18",
                  },
                  valueAsNumber: true,
                })}
                type="number"
                className={`form-control ${errors.age ? "is-invalid" : ""}`}
              />
              {errors.age && (
                <div className="invalid-feedback">{errors.age.message}</div>
              )}
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary w-100">
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
