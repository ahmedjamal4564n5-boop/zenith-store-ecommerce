import React, { useReducer } from "react";
import img from "../../../img/logo2.png";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
  form: {
    FirstName: "",
    ListName: "",
    email: "",
    password: "",
    checkbox: false,
  },

  errors: {
    name: "",
    email: "",
    password: "",
  },
};

function reducer(state, action) {
  switch (action.type) {
    case "CHANGE_INPUT":
      return {
        ...state,
        form: {
          ...state.form,
          [action.field]: action.value,
        },
      };

    case "SET_ERROR":
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.field]: action.value,
        },
      };

    case "CLEAR_ERRORS":
      return {
        ...state,
        errors: {
          name: "",
          email: "",
          password: "",
        },
      };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

function Register() {
  const navigate = useNavigate();

  const [state, dispatch] = useReducer(reducer, initialState);

  const { form, errors } = state;

  function handlButtenSubmit(e) {
    e.preventDefault();

    dispatch({ type: "CLEAR_ERRORS" });

    if (
      form.FirstName.trim() === "" ||
      form.ListName.trim() === ""
    ) {
      dispatch({
        type: "SET_ERROR",
        field: "name",
        value: "First Name and Last Name ",
      });
      return;
    }

    const email = form.email.trim().toLowerCase();

    if (!email.endsWith("@gmail.com")) {
      dispatch({
        type: "SET_ERROR",
        field: "email",
        value: "الإيميل لازم يكون @gmail.com",
      });
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (!passwordRegex.test(form.password)) {
      dispatch({
        type: "SET_ERROR",
        field: "password",
        value:
          "الباسورد لازم يحتوي على حرف كابيتال + حرف سمول + رقم + علامة، ولا يقل عن 6 حروف.",
      });

      return;
    }

    let users = [];

    try {
      const storedUsers =
        JSON.parse(localStorage.getItem("users"));

      users = Array.isArray(storedUsers)
        ? storedUsers
        : [];
    } catch {
      users = [];
    }

    const exists = users.some(
      (user) => user.email === email
    );

    if (exists) {
      dispatch({
        type: "SET_ERROR",
        field: "email",
        value: "الإيميل ده متسجل قبل كده",
      });

      return;
    }

    users.push({
      FirstName: form.FirstName,
      ListName: form.ListName,
      email,
      password: form.password,
    });

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    dispatch({
      type: "RESET_FORM",
    });

    navigate("/login");
  }
    return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-lg">

        <Link to="/" className="flex justify-center mb-8">
          <img src={img} className="w-44" alt="Zenith" />
        </Link>

        <div className="bg-white rounded-[30px] shadow-2xl border border-gray-100 p-8">

          <div className="text-center mb-8">

            <h1 className="text-4xl font-bold text-[#071426]">
              Create Account
            </h1>

            <p className="text-gray-500 mt-2">
              Join Zenith Store and start shopping.
            </p>

          </div>

          <form
            autoComplete="off"
            onSubmit={handlButtenSubmit}
            className="space-y-5"
          >

            <div className="grid grid-cols-2 gap-4">

              <input
                type="text"
                placeholder="First Name"
                value={form.FirstName}
                onChange={(e) =>
                  dispatch({
                    type: "CHANGE_INPUT",
                    field: "FirstName",
                    value: e.target.value,
                  })
                }
                className="h-14 rounded-xl border border-gray-200 px-5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              <input
                type="text"
                placeholder="Last Name"
                value={form.ListName}
                onChange={(e) =>
                  dispatch({
                    type: "CHANGE_INPUT",
                    field: "ListName",
                    value: e.target.value,
                  })
                }
                className="h-14 rounded-xl border border-gray-200 px-5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

            </div>

            {errors.name && (
              <p className="text-red-500 text-sm">
                {errors.name}
              </p>
            )}

            <div>

              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) =>
                  dispatch({
                    type: "CHANGE_INPUT",
                    field: "email",
                    value: e.target.value,
                  })
                }
                className="w-full h-14 rounded-xl border border-gray-200 px-5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors.email && (
                <p className="text-red-500 mt-2 text-sm">
                  {errors.email}
                </p>
              )}

            </div>

            <div>

              <input
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={(e) =>
                  dispatch({
                    type: "CHANGE_INPUT",
                    field: "password",
                    value: e.target.value,
                  })
                }
                className="w-full h-14 rounded-xl border border-gray-200 px-5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors.password && (
                <p className="text-red-500 mt-2 text-sm">
                  {errors.password}
                </p>
              )}

            </div>

            <div className="flex items-center justify-between">

              <label className="flex items-center gap-2 text-gray-600">

                <input
                  type="checkbox"
                  checked={form.checkbox}
                  onChange={(e) =>
                    dispatch({
                      type: "CHANGE_INPUT",
                      field: "checkbox",
                      value: e.target.checked,
                    })
                  }
                  className="accent-blue-600"
                />

                Remember me

              </label>

              <Link
                to="/login"
                className="text-blue-600 hover:underline"
              >
                Login
              </Link>

            </div>

            <button
              type="submit"
              className="w-full h-14 rounded-xl bg-[#F6B63E] text-[#071426] font-bold text-lg hover:bg-yellow-400 duration-300 shadow-lg"
            >
              Create Account
            </button>

            <div className="relative my-6">

              <hr />

              <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-gray-400">
                OR
              </span>

            </div>

            <button
              type="button"
              className="w-full h-14 rounded-xl border border-gray-200 flex items-center justify-center gap-3 hover:bg-gray-50 duration-300"
            >

              <FcGoogle className="text-2xl" />

              Continue with Google

            </button>

            <p className="text-center mt-8 text-gray-500">

              Already have an account?

              <Link
                to="/login"
                className="text-blue-600 font-semibold ml-2"
              >
                Login
              </Link>

            </p>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Register;