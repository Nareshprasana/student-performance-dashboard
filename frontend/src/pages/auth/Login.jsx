import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash, FaGraduationCap } from "react-icons/fa";
import { toast } from "react-toastify";
import { loginUser } from "../../api/auth";

export default function Login() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const res = await loginUser(data);

      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));

      toast.success("Login Successful");

      if (res.user.role === "teacher") {
        navigate("/teacher/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden max-w-5xl w-full grid lg:grid-cols-2">

        {/* Left Side */}

        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-blue-700 to-indigo-900 text-white p-12">

          <FaGraduationCap size={70} />

          <h1 className="text-4xl font-bold mt-6">
            Student Performance Dashboard
          </h1>

          <p className="mt-6 text-blue-100 leading-8">
            Manage learning articles, monitor student engagement,
            visualize analytics, and track reading progress using
            beautiful dashboards.
          </p>

        </div>

        {/* Right Side */}

        <div className="p-10">

          <h2 className="text-3xl font-bold text-gray-800">
            Welcome Back 👋
          </h2>

          <p className="text-gray-500 mt-2">
            Login to continue
          </p>

          <form
            className="mt-8 space-y-5"
            onSubmit={handleSubmit(onSubmit)}
          >

            {/* Email */}

            <div>

              <label className="text-sm font-semibold">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-2 border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                {...register("email", {
                  required: "Email is required",
                })}
              />

              <p className="text-red-500 text-sm mt-1">
                {errors.email?.message}
              </p>

            </div>

            {/* Password */}

            <div>

              <label className="text-sm font-semibold">
                Password
              </label>

              <div className="relative mt-2">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className="w-full border rounded-xl p-3 pr-12 focus:ring-2 focus:ring-blue-500 outline-none"
                  {...register("password", {
                    required: "Password is required",
                  })}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-4 text-gray-500"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

              <p className="text-red-500 text-sm mt-1">
                {errors.password?.message}
              </p>

            </div>

            {/* Remember */}

            <div className="flex justify-between items-center">

              <label className="flex items-center gap-2">

                <input type="checkbox" />

                <span className="text-sm">
                  Remember Me
                </span>

              </label>

              <button
                type="button"
                className="text-blue-600 text-sm"
              >
                Forgot Password?
              </button>

            </div>

            {/* Button */}

            <button
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-semibold"
            >
              {loading ? "Logging In..." : "Login"}
            </button>

          </form>

          <div className="mt-8 text-center">

            <p>

              Don't have an account?

              <Link
                to="/register"
                className="text-blue-600 ml-2 font-semibold"
              >
                Register
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}