import { useMemo, useState } from "react";
import "./App.css";

/* =========================
   ICON COMPONENT
========================= */

function Icon({ name, size = 20, stroke = 1.8 }) {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    car: (
      <>
        <path d="M5 17h14" />
        <path d="M6 17v2" />
        <path d="M18 17v2" />
        <path d="M4 17v-4l2-5h12l2 5v4" />
        <path d="M6 12h12" />
        <circle cx="7.5" cy="16" r="1" />
        <circle cx="16.5" cy="16" r="1" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 9h18" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    fuel: (
      <>
        <path d="M6 21V4a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v17" />
        <path d="M4 21h15" />
        <path d="M17 7h2l2 2v8a2 2 0 0 1-2 2h-1" />
        <path d="M8 6h6v5H8z" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M16 5a3 3 0 0 1 0 6M18 14c2.5.6 4 2.4 4 5" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H6v-2.6h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V5h2.6v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2.6H21a1.7 1.7 0 0 0-1.6 1Z" />
      </>
    ),
    heart: (
      <path d="M20.8 8.8c0 5.5-8.8 10.7-8.8 10.7S3.2 14.3 3.2 8.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z" />
    ),
    star: (
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    check: <path d="m5 12 4 4L19 6" />,
    shield: (
      <>
        <path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z" />
        <path d="m8.5 12 2.3 2.3 4.7-5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="M5 5l14 14M19 5 5 19" />
      </>
    ),
    phone: (
      <path d="M6 3h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L16 13l5 2v3c0 1.1-.9 2-2 2C10.7 20 4 13.3 4 5a2 2 0 0 1 2-2Z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.3 2.5 3.5 5.5 3.5 9s-1.2 6.5-3.5 9c-2.3-2.5-3.5-5.5-3.5-9S9.7 5.5 12 3Z" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* =========================
   CAR DATA
========================= */

const cars = [
  {
    id: 1,
    name: "BMW 3 Series",
    brand: "BMW",
    type: "Sedan",
    price: 79,
    fuel: "Petrol",
    seats: 5,
    transmission: "Automatic",
    year: 2025,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
    description:
      "A refined luxury sedan combining sporty performance, premium comfort and modern technology.",
    features: [
      "Apple CarPlay",
      "Leather Interior",
      "Parking Sensors",
      "Cruise Control",
    ],
  },
  {
    id: 2,
    name: "Range Rover Evoque",
    brand: "Land Rover",
    type: "SUV",
    price: 129,
    fuel: "Diesel",
    seats: 5,
    transmission: "Automatic",
    year: 2025,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85",
    description:
      "Premium SUV comfort with confident handling, spacious seating and an elegant road presence.",
    features: [
      "Panoramic Roof",
      "Leather Seats",
      "360° Camera",
      "Navigation",
    ],
  },
  {
    id: 3,
    name: "Toyota Camry",
    brand: "Toyota",
    type: "Sedan",
    price: 59,
    fuel: "Petrol",
    seats: 5,
    transmission: "Automatic",
    year: 2024,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=85",
    description:
      "A comfortable and dependable sedan designed for smooth city driving and long journeys.",
    features: [
      "Air Conditioning",
      "Bluetooth",
      "Cruise Control",
      "Rear Camera",
    ],
  },
  {
    id: 4,
    name: "Mercedes-Benz GLC",
    brand: "Mercedes-Benz",
    type: "SUV",
    price: 119,
    fuel: "Diesel",
    seats: 5,
    transmission: "Automatic",
    year: 2025,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
    description:
      "A sophisticated luxury SUV offering premium materials, smooth performance and advanced technology.",
    features: [
      "Ambient Lighting",
      "Digital Cockpit",
      "Parking Assist",
      "Heated Seats",
    ],
  },
  {
    id: 5,
    name: "Porsche 911",
    brand: "Porsche",
    type: "Sports",
    price: 249,
    fuel: "Petrol",
    seats: 2,
    transmission: "Automatic",
    year: 2025,
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
    description:
      "An iconic sports car delivering exceptional performance, precision and driving excitement.",
    features: [
      "Sport Mode",
      "Premium Audio",
      "Navigation",
      "Sport Seats",
    ],
  },
  {
    id: 6,
    name: "Audi Q7",
    brand: "Audi",
    type: "SUV",
    price: 139,
    fuel: "Diesel",
    seats: 7,
    transmission: "Automatic",
    year: 2024,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85",
    description:
      "A spacious premium SUV built for families, business trips and comfortable long-distance travel.",
    features: [
      "7 Seats",
      "Virtual Cockpit",
      "Quattro AWD",
      "Panoramic Roof",
    ],
  },
];

/* =========================
   LOGO
========================= */

function Logo() {
  return (
    <a href="#home" className="logo">
      <div className="logo-icon">
        <Icon name="car" size={24} />
      </div>

      <div className="logo-text">
        <strong>CARIOBYLA</strong>
        <span>RENT • DRIVE • EXPLORE</span>
      </div>
    </a>
  );
}

/* =========================
   APP
========================= */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All Brands");
  const [fuel, setFuel] = useState("All Fuel");
  const [transmission, setTransmission] =
    useState("All Transmission");
  const [maxPrice, setMaxPrice] = useState(300);

  const [selectedCar, setSelectedCar] = useState(null);
  const [bookingCar, setBookingCar] = useState(null);

  const [favorites, setFavorites] = useState([]);

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  const [booking, setBooking] = useState({
    name: "",
    pickup: "",
    returnDate: "",
    location: "",
    phone: "",
    email: "",
  });

  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: "",
  });

  /* FILTER SYSTEM */

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesSearch =
        car.name.toLowerCase().includes(search.toLowerCase()) ||
        car.brand.toLowerCase().includes(search.toLowerCase());

      const matchesBrand =
        brand === "All Brands" || car.brand === brand;

      const matchesFuel =
        fuel === "All Fuel" || car.fuel === fuel;

      const matchesTransmission =
        transmission === "All Transmission" ||
        car.transmission === transmission;

      const matchesPrice = car.price <= maxPrice;

      return (
        matchesSearch &&
        matchesBrand &&
        matchesFuel &&
        matchesTransmission &&
        matchesPrice
      );
    });
  }, [search, brand, fuel, transmission, maxPrice]);

  /* FAVORITE */

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  /* SCROLL */

  function goToCars() {
    document
      .getElementById("cars")
      ?.scrollIntoView({ behavior: "smooth" });

    setMenuOpen(false);
  }

  /* BOOKING */

  function handleBooking(e) {
    e.preventDefault();

    setBookingSuccess(true);

    setTimeout(() => {
      setBookingSuccess(false);
      setBookingCar(null);

      setBooking({
        name: "",
        pickup: "",
        returnDate: "",
        location: "",
        phone: "",
        email: "",
      });
    }, 2500);
  }

  /* CONTACT */

  function handleContact(e) {
    e.preventDefault();

    setContactSuccess(true);

    setTimeout(() => {
      setContactSuccess(false);

      setContact({
        name: "",
        email: "",
        message: "",
      });
    }, 2500);
  }

  return (
    <div className="app">
      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="nav-container">
          <Logo />

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>

            <a href="#cars" onClick={() => setMenuOpen(false)}>
              Cars
            </a>

            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>

            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>

            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>

            <button className="mobile-book" onClick={goToCars}>
              Book Now
            </button>
          </nav>

          <div className="nav-actions">
            <button
              className="nav-search"
              onClick={goToCars}
              aria-label="Search"
            >
              <Icon name="search" />
            </button>

            <button className="gold-button" onClick={goToCars}>
              Book Now
              <Icon name="arrow" size={17} />
            </button>

            <button
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <Icon
                name={menuOpen ? "close" : "menu"}
                size={24}
              />
            </button>
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}

      <main>
        <section className="hero" id="home">
          <div className="hero-content-wrapper">
            <div className="hero-content">
              <div className="eyebrow">
                <Icon name="star" size={14} />
                Premium Car Rental
              </div>

              <h1>
                Drive Your Dream
                <br />
                With <span>Cariobylia</span>
              </h1>

              <p>
                Luxury, comfort, and freedom — all in one place.
                Rent the perfect car for your next journey and
                make every mile memorable.
              </p>

              <div className="hero-buttons">
                <button className="gold-button" onClick={goToCars}>
                  Explore Cars
                  <Icon name="arrow" size={18} />
                </button>

                <a href="#about" className="outline-button">
                  Learn More
                </a>
              </div>

              <div className="hero-stats">
                <div>
                  <strong>500+</strong>
                  <span>Premium Cars</span>
                </div>

                <div>
                  <strong>50+</strong>
                  <span>Locations</span>
                </div>

                <div>
                  <strong>4.9</strong>
                  <span>Customer Rating</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SEARCH ================= */}

        <section className="search-wrapper">
          <div className="search-box">
            <div className="search-heading">
              <div className="search-tab">
                <Icon name="car" size={17} />
                Search Cars
              </div>

              <span>Find your perfect ride</span>
            </div>

            <div className="search-fields">
              <label>
                <Icon name="location" size={17} />

                <span>Pick-up Location</span>

                <input
                  type="text"
                  placeholder="Enter location"
                />
              </label>

              <label>
                <Icon name="calendar" size={17} />

                <span>Pick-up Date</span>

                <input type="date" />
              </label>

              <label>
                <Icon name="calendar" size={17} />

                <span>Return Date</span>

                <input type="date" />
              </label>

              <label>
                <Icon name="car" size={17} />

                <span>Car Brand</span>

                <select
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    goToCars();
                  }}
                >
                  <option>All Brands</option>
                  <option>BMW</option>
                  <option>Land Rover</option>
                  <option>Toyota</option>
                  <option>Mercedes-Benz</option>
                  <option>Porsche</option>
                  <option>Audi</option>
                </select>
              </label>

              <button className="gold-button" onClick={goToCars}>
                Search
              </button>
            </div>
          </div>
        </section>

        {/* ================= CARS ================= */}

        <section className="section cars-section" id="cars">
          <div className="section-heading">
            <div>
              <div className="small-label">OUR FLEET</div>

              <h2>Featured Cars</h2>

              <p>
                Choose from our wide range of premium vehicles
                for your next adventure.
              </p>
            </div>

            <span className="results">
              {filteredCars.length} vehicles available
            </span>
          </div>

          {/* FILTERS */}

          <div className="filters">
            <div className="filter-search">
              <Icon name="search" size={18} />

              <input
                placeholder="Search by car name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            >
              <option>All Brands</option>
              <option>BMW</option>
              <option>Land Rover</option>
              <option>Toyota</option>
              <option>Mercedes-Benz</option>
              <option>Porsche</option>
              <option>Audi</option>
            </select>

            <select
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
            >
              <option>All Fuel</option>
              <option>Petrol</option>
              <option>Diesel</option>
            </select>

            <select
              value={transmission}
              onChange={(e) =>
                setTransmission(e.target.value)
              }
            >
              <option>All Transmission</option>
              <option>Automatic</option>
              <option>Manual</option>
            </select>

            <label className="price-filter">
              <span>Up to ${maxPrice}/day</span>

              <input
                type="range"
                min="50"
                max="300"
                step="10"
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(Number(e.target.value))
                }
              />
            </label>
          </div>

          {filteredCars.length > 0 ? (
            <div className="car-grid">
              {filteredCars.map((car) => (
                <article className="car-card" key={car.id}>
                  <div className="car-image">
                    <img src={car.image} alt={car.name} />

                    <span className="availability">
                      <i></i>
                      Available
                    </span>

                    <button
                      className={`favorite ${
                        favorites.includes(car.id)
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        toggleFavorite(car.id)
                      }
                    >
                      <Icon name="heart" size={18} />
                    </button>
                  </div>

                  <div className="car-content">
                    <div className="car-title">
                      <div>
                        <h3>{car.name}</h3>
                        <span>{car.type}</span>
                      </div>

                      <div className="price">
                        <strong>${car.price}</strong>
                        <small>/day</small>
                      </div>
                    </div>

                    <div className="rating">
                      <Icon name="star" size={15} />
                      <strong>{car.rating}</strong>
                      <span>Excellent</span>
                    </div>

                    <div className="specs">
                      <span>
                        <Icon name="fuel" size={15} />
                        {car.fuel}
                      </span>

                      <span>
                        <Icon name="users" size={15} />
                        {car.seats} Seats
                      </span>

                      <span>
                        <Icon name="gear" size={15} />
                        {car.transmission}
                      </span>
                    </div>

                    <button
                      className="details-button"
                      onClick={() =>
                        setSelectedCar(car)
                      }
                    >
                      View Details
                      <Icon name="arrow" size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Icon name="car" size={45} />

              <h3>No cars found</h3>

              <p>
                Try changing your search or filters.
              </p>

              <button
                className="gold-button"
                onClick={() => {
                  setSearch("");
                  setBrand("All Brands");
                  setFuel("All Fuel");
                  setTransmission("All Transmission");
                  setMaxPrice(300);
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* ================= HOW IT WORKS ================= */}

        <section className="how-section" id="services">
          <div className="center-heading">
            <div className="small-label">EASY PROCESS</div>

            <h2>How It Works</h2>

            <p>Renting a car has never been easier.</p>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-icon">
                <Icon name="search" size={28} />
              </div>

              <span>01</span>

              <h3>Search</h3>

              <p>
                Find the perfect car according to your needs.
              </p>
            </div>

            <div className="step-line"></div>

            <div className="step">
              <div className="step-icon">
                <Icon name="calendar" size={28} />
              </div>

              <span>02</span>

              <h3>Book</h3>

              <p>
                Choose your dates and confirm your booking.
              </p>
            </div>

            <div className="step-line"></div>

            <div className="step">
              <div className="step-icon">
                <Icon name="car" size={28} />
              </div>

              <span>03</span>

              <h3>Drive</h3>

              <p>
                Pick up your car and enjoy your journey.
              </p>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}

        <section className="section about-section" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85"
              alt="Premium Cariobylia vehicle"
            />

            <div className="experience-card">
              <strong>10+</strong>

              <span>
                Years of
                <br />
                Excellence
              </span>
            </div>
          </div>

          <div className="about-content">
            <div className="small-label">
              WHY CARIOBYLIA
            </div>

            <h2>More Than Just a Car Rental</h2>

            <p>
              At Cariobylia, we believe renting a car should be
              simple, transparent and enjoyable. Our carefully
              selected fleet is maintained to high standards so
              you can focus on your journey.
            </p>

            <div className="benefits">
              <div>
                <Icon name="shield" size={27} />

                <section>
                  <h4>Reliable & Safe</h4>
                  <p>
                    Well-maintained vehicles for peace of mind.
                  </p>
                </section>
              </div>

              <div>
                <Icon name="clock" size={27} />

                <section>
                  <h4>24/7 Support</h4>
                  <p>
                    Our support team is ready whenever you need us.
                  </p>
                </section>
              </div>

              <div>
                <Icon name="star" size={27} />

                <section>
                  <h4>Premium Selection</h4>
                  <p>
                    From practical sedans to luxury vehicles.
                  </p>
                </section>
              </div>

              <div>
                <Icon name="check" size={27} />

                <section>
                  <h4>Easy Booking</h4>
                  <p>
                    A simple booking process without unnecessary
                    steps.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </section>

        {/* ================= STATS ================= */}

        <section className="stats-section">
          <div>
            <strong>500+</strong>
            <span>Cars Available</span>
          </div>

          <div>
            <strong>10K+</strong>
            <span>Happy Customers</span>
          </div>

          <div>
            <strong>50+</strong>
            <span>Locations</span>
          </div>

          <div>
            <strong>4.9</strong>
            <span>Average Rating</span>
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}

        <section className="section testimonials">
          <div className="center-heading">
            <div className="small-label">
              TESTIMONIALS
            </div>

            <h2>What Our Customers Say</h2>

            <p>
              Real experiences from our valued customers.
            </p>
          </div>

          <div className="testimonial-grid">
            {[
              {
                name: "Ayesha Khan",
                initials: "AK",
                text: "The car was spotless and the whole booking process was incredibly easy.",
              },
              {
                name: "Hamza Ali",
                initials: "HA",
                text: "Excellent cars, transparent pricing and very professional service.",
              },
              {
                name: "Sara Ahmed",
                initials: "SA",
                text: "A smooth rental experience from booking to returning the vehicle.",
              },
            ].map((item) => (
              <div className="testimonial" key={item.name}>
                <div className="stars">
                  <Icon name="star" size={15} />
                  <Icon name="star" size={15} />
                  <Icon name="star" size={15} />
                  <Icon name="star" size={15} />
                  <Icon name="star" size={15} />
                </div>

                <p>"{item.text}"</p>

                <div className="customer">
                  <div className="avatar">
                    {item.initials}
                  </div>

                  <div>
                    <strong>{item.name}</strong>
                    <span>Verified Customer</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CTA ================= */}

        <section className="cta-section">
          <div>
            <div className="small-label">
              YOUR JOURNEY STARTS HERE
            </div>

            <h2>Ready to Hit the Road?</h2>

            <p>
              Book your perfect car today and start your next
              adventure with Cariobylia.
            </p>

            <button className="gold-button" onClick={goToCars}>
              Book Your Car
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </section>

        {/* ================= CONTACT ================= */}

        <section className="section contact-section" id="contact">
          <div className="contact-info">
            <div className="small-label">
              GET IN TOUCH
            </div>

            <h2>We'd Love to Hear From You</h2>

            <p>
              Have a question about a vehicle, booking or our
              services? Contact our team and we'll be happy to
              help.
            </p>

            <div className="contact-details">
              <a href="mailto:info@cariobylia.com">
                <Icon name="mail" size={21} />

                <span>
                  <small>Email</small>
                  info@cariobylia.com
                </span>
              </a>

              <a href="tel:+923001234567">
                <Icon name="phone" size={21} />

                <span>
                  <small>Phone</small>
                  +92 300 1234567
                </span>
              </a>

              <div>
                <Icon name="location" size={21} />

                <span>
                  <small>Office</small>
                  Lahore, Pakistan
                </span>
              </div>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={handleContact}
          >
            <div className="form-row">
              <label>
                Your Name

                <input
                  required
                  placeholder="Enter your name"
                  value={contact.name}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      name: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Email Address

                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  value={contact.email}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      email: e.target.value,
                    })
                  }
                />
              </label>
            </div>

            <label>
              Message

              <textarea
                required
                rows="6"
                placeholder="How can we help?"
                value={contact.message}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    message: e.target.value,
                  })
                }
              />
            </label>

            <button className="gold-button" type="submit">
              Send Message
              <Icon name="arrow" size={17} />
            </button>

            {contactSuccess && (
              <div className="success">
                <Icon name="check" size={17} />
                Message submitted successfully.
              </div>
            )}
          </form>
        </section>
      </main>

      {/* ================= FOOTER ================= */}

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />

            <p>
              Your trusted partner for premium car rentals.
              Drive with freedom, style and comfort.
            </p>

            <div className="socials">
              <a href="#facebook">f</a>
              <a href="#instagram">◎</a>
              <a href="#twitter">𝕏</a>
              <a href="#linkedin">in</a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <a href="#about">About Us</a>
            <a href="#cars">Our Cars</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <a href="#cars">Car Rental</a>
            <a href="#cars">Luxury Cars</a>
            <a href="#cars">Long Term Rental</a>
            <a href="#cars">Corporate Rental</a>
          </div>

          <div className="footer-column">
            <h4>Contact</h4>
            <span>Lahore, Pakistan</span>
            <span> +92 </span>
            <span>info@cariobylia.com</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 Cariobylia. All rights reserved.
          </span>

          <span>
            Premium mobility for every journey.
          </span>
        </div>
      </footer>

      {/* ================= CAR DETAILS MODAL ================= */}

      {selectedCar && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedCar(null)}
        >
          <div
            className="modal car-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSelectedCar(null)}
            >
              <Icon name="close" />
            </button>

            <img
              src={selectedCar.image}
              alt={selectedCar.name}
            />

            <div className="modal-body">
              <div className="modal-title">
                <div>
                  <span>
                    {selectedCar.brand} •{" "}
                    {selectedCar.type}
                  </span>

                  <h2>{selectedCar.name}</h2>
                </div>

                <div className="modal-price">
                  <strong>
                    ${selectedCar.price}
                  </strong>
                  <small>/day</small>
                </div>
              </div>

              <div className="modal-rating">
                <Icon name="star" size={16} />
                {selectedCar.rating} Excellent
              </div>

              <p>{selectedCar.description}</p>

              <div className="detail-grid">
                <div>
                  <Icon name="fuel" />
                  <small>Fuel</small>
                  <strong>{selectedCar.fuel}</strong>
                </div>

                <div>
                  <Icon name="users" />
                  <small>Seats</small>
                  <strong>{selectedCar.seats}</strong>
                </div>

                <div>
                  <Icon name="gear" />
                  <small>Transmission</small>
                  <strong>
                    {selectedCar.transmission}
                  </strong>
                </div>

                <div>
                  <Icon name="calendar" />
                  <small>Year</small>
                  <strong>{selectedCar.year}</strong>
                </div>
              </div>

              <h3>Premium Features</h3>

              <div className="feature-list">
                {selectedCar.features.map((feature) => (
                  <span key={feature}>
                    <Icon name="check" size={14} />
                    {feature}
                  </span>
                ))}
              </div>

              <button
                className="gold-button full"
                onClick={() => {
                  setBookingCar(selectedCar);
                  setSelectedCar(null);
                }}
              >
                Book This Car
                <Icon name="arrow" size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= BOOKING MODAL ================= */}

      {bookingCar && (
        <div
          className="modal-overlay"
          onClick={() => setBookingCar(null)}
        >
          <div
            className="modal booking-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setBookingCar(null)}
            >
              <Icon name="close" />
            </button>

            <div className="booking-heading">
              <div className="small-label">
                RESERVE YOUR CAR
              </div>

              <h2>Book {bookingCar.name}</h2>

              <p>
                ${bookingCar.price}/day •{" "}
                {bookingCar.transmission} •{" "}
                {bookingCar.seats} Seats
              </p>
            </div>

            <form onSubmit={handleBooking}>
              <div className="form-row">
                <label>
                  Full Name

                  <input
                    required
                    placeholder="Your full name"
                    value={booking.name}
                    onChange={(e) =>
                      setBooking({
                        ...booking,
                        name: e.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Contact Number

                  <input
                    required
                    placeholder="+92..."
                    value={booking.phone}
                    onChange={(e) =>
                      setBooking({
                        ...booking,
                        phone: e.target.value,
                      })
                    }
                  />
                </label>
              </div>

              <label>
                Email Address

                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  value={booking.email}
                  onChange={(e) =>
                    setBooking({
                      ...booking,
                      email: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Pickup Location

                <input
                  required
                  placeholder="Enter pickup location"
                  value={booking.location}
                  onChange={(e) =>
                    setBooking({
                      ...booking,
                      location: e.target.value,
                    })
                  }
                />
              </label>

              <div className="form-row">
                <label>
                  Pickup Date

                  <input
                    required
                    type="date"
                    value={booking.pickup}
                    onChange={(e) =>
                      setBooking({
                        ...booking,
                        pickup: e.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Return Date

                  <input
                    required
                    type="date"
                    value={booking.returnDate}
                    onChange={(e) =>
                      setBooking({
                        ...booking,
                        returnDate: e.target.value,
                      })
                    }
                  />
                </label>
              </div>

              <button
                className="gold-button full"
                type="submit"
              >
                Confirm Booking
                <Icon name="check" size={18} />
              </button>

              {bookingSuccess && (
                <div className="success">
                  <Icon name="check" size={17} />
                  Booking request submitted successfully!
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;