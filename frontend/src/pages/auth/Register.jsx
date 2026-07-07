import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash, FaGraduationCap } from "react-icons/fa";
import { toast } from "react-toastify";
import { registerUser } from "../../api/auth";

export default function Register() {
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

      await registerUser(data);

      toast.success("Registration Successful");

      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-6xl grid lg:grid-cols-2">

        {/* Left Side */}

        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-indigo-700 to-blue-900 text-white p-12">

          <FaGraduationCap size={70} />

          <h1 className="text-4xl font-bold mt-6">
            Student Performance Dashboard
          </h1>

          <p className="mt-6 leading-8 text-blue-100">
            Create an account to access learning articles,
            analytics dashboards and student engagement reports.
          </p>

        </div>

        {/* Right Side */}

        <div className="p-10">

          <h2 className="text-3xl font-bold">
            Create Account
          </h2>

          <p className="text-gray-500 mt-2">
            Join the platform today
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 mt-8"
          >

            <div>
              <label className="font-semibold text-sm">
                Full Name
              </label>

              <input
                className="w-full border rounded-xl mt-2 p-3"
                placeholder="John Doe"
                {...register("name", {
                  required: "Name is required",
                })}
              />

              <p className="text-red-500 text-sm">
                {errors.name?.message}
              </p>
            </div>

            <div>
              <label className="font-semibold text-sm">
                Email
              </label>

              <input
                type="email"
                className="w-full border rounded-xl mt-2 p-3"
                placeholder="example@email.com"
                {...register("email", {
                  required: "Email is required",
                })}
              />

              <p className="text-red-500 text-sm">
                {errors.email?.message}
              </p>
            </div>

            <div>

              <label className="font-semibold text-sm">
                Password
              </label>

              <div className="relative mt-2">

                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full border rounded-xl p-3 pr-12"
                  placeholder="Password"
                  {...register("password", {
                    required: "Password is required",
                  })}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-4"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

              <p className="text-red-500 text-sm">
                {errors.password?.message}
              </p>

            </div>

            <div>

              <label className="font-semibold text-sm">
                Role
              </label>

              <select
                className="w-full border rounded-xl mt-2 p-3"
                {...register("role")}
              >
                <option value="student">
                  Student
                </option>

                <option value="teacher">
                  Teacher
                </option>

              </select>

            </div>

            <button
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl py-3 font-semibold"
            >
              {loading
                ? "Creating..."
                : "Create Account"}
            </button>

          </form>

          <p className="text-center mt-8">

            Already have an account?

            <Link
              to="/"
              className="text-blue-600 font-semibold ml-2"
            >
              Login
            </Link>

          </p>

        </div>

      </div>
    </div>
  );
}