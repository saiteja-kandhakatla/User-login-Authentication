import { useForm } from "react-hook-form";
import axios from "axios";
function SignIn() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Login submitted:", data);
    // Send data to backend or auth service
    // For example, using axios:
    axios
      .post("http://localhost:3000/user/login", data)
      .then((response) => {
        const { data } = response;
        const { message, status } = data;
        if (message === "Login successful") {
          alert("Login successful");
          // Redirect to dashboard or home page
          window.location.href = "/about";
        } else {
          alert("Invalid credentials, please try again.");
        }
      })
      .catch((error) => {
        console.error("Login error:", error);
        alert("An error occurred, please try again later.", error.message);
      });
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Sign In</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border p-4 rounded shadow-sm"
      >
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

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            {...register("password", {
              required: "Password is required",
            })}
            type="password"
            className={`form-control ${errors.password ? "is-invalid" : ""}`}
          />
          {errors.password && (
            <div className="invalid-feedback">{errors.password.message}</div>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Sign In
        </button>
      </form>
    </div>
  );
}

export default SignIn;
