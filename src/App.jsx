import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
} from "react-router-dom";

/* ---------------- HOME PAGE ---------------- */

function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const oldQueries =
      JSON.parse(localStorage.getItem("queries")) || [];

    const updatedQueries = [...oldQueries, formData];

    localStorage.setItem(
      "queries",
      JSON.stringify(updatedQueries)
    );

    alert("Message Submitted Successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="bg-white text-gray-800 overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-5 bg-white shadow-md sticky top-0 z-50">

        <h1 className="text-4xl font-extrabold text-orange-600">
          BoxCraft
        </h1>

        <div className="flex gap-8 font-semibold text-lg items-center">
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>

          <Link
            to="/admin-login"
            className="bg-black text-white px-5 py-2 rounded-xl"
          >
            Admin
          </Link>
        </div>

      </nav>

      {/* HERO */}
      <section className="min-h-screen bg-orange-50 flex flex-col lg:flex-row items-center justify-between px-10 py-20">

        <div className="max-w-3xl">

          <h1 className="text-7xl font-extrabold leading-tight">
            Smart Packaging
            <span className="text-orange-600">
              {" "}Solutions{" "}
            </span>
            For Modern Businesses
          </h1>

          <p className="mt-8 text-xl text-gray-600 leading-9">
            Premium packaging systems for logistics,
            food delivery, e-commerce brands,
            and enterprise shipping operations.
          </p>

          <div className="mt-10 flex gap-6">

            <button className="bg-orange-600 text-white px-8 py-4 rounded-2xl text-lg hover:bg-orange-700 transition">
              Explore Products
            </button>

            <button className="border-2 border-black px-8 py-4 rounded-2xl text-lg hover:bg-black hover:text-white transition">
              Get Quote
            </button>

          </div>

        </div>

        <div className="mt-16 lg:mt-0">

          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop"
            alt="delivery"
            className="w-[700px] rounded-3xl shadow-2xl"
          />

        </div>

      </section>

      {/* STATS */}
      <section className="py-16 bg-black text-white">

        <div className="grid md:grid-cols-4 gap-10 text-center px-10">

          <div>
            <h1 className="text-5xl font-bold text-orange-500">
              10M+
            </h1>

            <p className="mt-3 text-lg">
              Boxes Delivered
            </p>
          </div>

          <div>
            <h1 className="text-5xl font-bold text-orange-500">
              500+
            </h1>

            <p className="mt-3 text-lg">
              Enterprise Clients
            </p>
          </div>

          <div>
            <h1 className="text-5xl font-bold text-orange-500">
              25+
            </h1>

            <p className="mt-3 text-lg">
              Cities Served
            </p>
          </div>

          <div>
            <h1 className="text-5xl font-bold text-orange-500">
              99%
            </h1>

            <p className="mt-3 text-lg">
              Client Satisfaction
            </p>
          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-24 px-10"
      >

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop"
            className="rounded-3xl shadow-2xl"
          />

          <div>

            <h2 className="text-5xl font-bold leading-tight">
              Revolutionizing The Packaging Industry
            </h2>

            <p className="mt-8 text-lg text-gray-600 leading-9">
              BoxCraft delivers innovative and sustainable packaging
              solutions tailored for fast-growing businesses.
            </p>

            <p className="mt-6 text-lg text-gray-600 leading-9">
              From custom branding to enterprise logistics support,
              we help companies improve customer experience
              and reduce operational inefficiencies.
            </p>

          </div>

        </div>

      </section>

      {/* PRODUCTS */}
      <section
        id="products"
        className="py-24 bg-orange-50 px-10"
      >

        <h2 className="text-5xl font-bold text-center mb-16">
          Our Products
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {[
            {
              title: "Food Delivery Boxes",
              img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop",
            },
            {
              title: "E-Commerce Packaging",
              img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
            },
            {
              title: "Custom Branding Boxes",
              img: "https://images.unsplash.com/photo-1581092919535-7146ff1a5905?q=80&w=1200&auto=format&fit=crop",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition"
            >

              <img
                src={item.img}
                className="h-72 w-full object-cover"
              />

              <div className="p-8">

                <h3 className="text-3xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-8">
                  Durable and premium-grade packaging solutions
                  for modern logistics businesses.
                </p>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="py-24 px-10"
      >

        <h2 className="text-5xl font-bold text-center mb-16">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {[
            "Custom Packaging Design",
            "Bulk Manufacturing",
            "Enterprise Logistics Support",
            "Eco-Friendly Materials",
            "Brand Printing Solutions",
            "24/7 Client Support",
          ].map((service, index) => (
            <div
              key={index}
              className="bg-black text-white p-10 rounded-3xl shadow-xl"
            >

              <h3 className="text-2xl font-bold">
                {service}
              </h3>

              <p className="mt-5 text-gray-300 leading-8">
                High-performance packaging services built
                for scalable enterprise operations.
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-24 px-10 bg-orange-50"
      >

        <h2 className="text-5xl font-bold text-center mb-14">
          Contact Us
        </h2>

        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto grid gap-6"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="p-5 rounded-2xl border"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="p-5 rounded-2xl border"
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="p-5 rounded-2xl border"
          ></textarea>

          <button className="bg-orange-600 text-white py-5 rounded-2xl text-xl hover:bg-orange-700 transition">
            Submit Inquiry
          </button>

        </form>

      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-12 px-10">

        <div className="grid md:grid-cols-3 gap-10">

          <div>

            <h1 className="text-4xl font-bold text-orange-500">
              BoxCraft
            </h1>

            <p className="mt-6 text-gray-400 leading-8">
              Premium packaging and logistics solutions
              for modern businesses worldwide.
            </p>

          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Quick Links
            </h2>

            <div className="mt-5 grid gap-3 text-gray-400">
              <p>About</p>
              <p>Products</p>
              <p>Services</p>
              <p>Contact</p>
            </div>

          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Contact
            </h2>

            <div className="mt-5 grid gap-3 text-gray-400">
              <p>support@boxcraft.com</p>
              <p>+91 9142462306</p>
              <p>Gurugram, India</p>
            </div>

          </div>

        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-500">
          © 2026 BoxCraft Packaging Solutions. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}

/* ---------------- ADMIN LOGIN ---------------- */

function AdminLogin() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      loginData.username === "admin" &&
      loginData.password === "admin123"
    ) {
      localStorage.setItem("adminAuth", "true");

      navigate("/admin");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md"
      >

        <h1 className="text-4xl font-bold text-center mb-8">
          Admin Login
        </h1>

        <div className="grid gap-5">

          <input
            type="text"
            placeholder="Username"
            className="border p-4 rounded-xl"
            onChange={(e) =>
              setLoginData({
                ...loginData,
                username: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-4 rounded-xl"
            onChange={(e) =>
              setLoginData({
                ...loginData,
                password: e.target.value,
              })
            }
          />

          <button className="bg-black text-white py-4 rounded-xl">
            Login
          </button>

        </div>

      </form>

    </div>
  );
}

/* ---------------- ADMIN DASHBOARD ---------------- */

function AdminDashboard() {
  const navigate = useNavigate();

  const [queries, setQueries] = useState([]);

  useEffect(() => {
    const isAuth =
      localStorage.getItem("adminAuth");

    if (!isAuth) {
      navigate("/admin-login");
    }

    const savedQueries =
      JSON.parse(localStorage.getItem("queries")) || [];

    setQueries(savedQueries);
  }, []);

  const logout = () => {
    localStorage.removeItem("adminAuth");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold">
          Admin Dashboard
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-5 py-3 rounded-xl"
        >
          Logout
        </button>

      </div>

      <div className="grid gap-6">

        {queries.length === 0 ? (
          <p>No Customer Queries</p>
        ) : (
          queries.map((q, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-xl"
            >

              <h2 className="text-2xl font-bold">
                {q.name}
              </h2>

              <p className="text-orange-600">
                {q.email}
              </p>

              <p className="mt-4 text-gray-700">
                {q.message}
              </p>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

/* ---------------- APP ---------------- */

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route
        path="/admin-login"
        element={<AdminLogin />}
      />

      <Route
        path="/admin"
        element={<AdminDashboard />}
      />

      <Route
        path="*"
        element={<Navigate to="/" />}
      />

    </Routes>
  );
}

export default App;