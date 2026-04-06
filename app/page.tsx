"use client";

import { useState } from "react";

export default function Home() {
  const [menu, setMenu] = useState(false);

  return (
    <main>
      {/* NAVBAR */}
      <header className="fixed w-full bg-dark/90 backdrop-blur z-50">
        <div className="flex justify-between items-center p-4 max-w-6xl mx-auto">
          <h1 className="text-xl font-bold text-primary">
            COZY VIBES VAULT
          </h1>

          <nav className="hidden md:flex gap-6">
            <a href="#lounge">Lounge</a>
            <a href="#restaurant">Restaurant</a>
            <a href="#rooms">Rooms</a>
            <a href="#events">Events</a>
            <a href="#contact">Contact</a>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMenu(!menu)}
          >
            ☰
          </button>
        </div>

        {menu && (
          <div className="md:hidden bg-dark p-4 space-y-3">
            <a href="#lounge">Lounge</a>
            <a href="#restaurant">Restaurant</a>
            <a href="#rooms">Rooms</a>
            <a href="#events">Events</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-5xl font-bold mb-4">
          COZY VIBES VAULT
        </h1>
        <p className="text-lg mb-4">
          Lounge • Restaurant • Shortlet & Lodging
        </p>
        <p className="mb-6 text-gray-300">
          Eat • Drink • Vibe • Stay
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://wa.me/2348036245880"
            className="btn btn-primary"
          >
            Book a Table
          </a>

          <a
            href="https://wa.me/2348036245880"
            className="btn btn-blue"
          >
            Reserve Room
          </a>

          <a href="#restaurant" className="btn btn-gold">
            View Menu
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6">
          Welcome to Cozy Vibes Vault
        </h2>

        <p className="text-gray-300 mb-4">
          Your ultimate lifestyle destination combining lounge,
          restaurant, and shortlet accommodation in Lagos.
        </p>

        <p className="text-gray-300">
          Whether you're here to dine, party, or stay — we’ve got
          you covered.
        </p>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-black">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          {/* Lounge */}
          <div className="bg-dark p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-3">
              🍸 Lounge & Bar
            </h3>
            <p className="text-gray-300 mb-4">
              Premium drinks, DJ vibes, VIP experience.
            </p>
            <a
              href="https://wa.me/2348036245880"
              className="btn btn-primary"
            >
              Experience Vibe
            </a>
          </div>

          {/* Restaurant */}
          <div className="bg-dark p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-3">
              🍽 Restaurant
            </h3>
            <p className="text-gray-300 mb-4">
              Nigerian & continental meals.
            </p>
            <a href="#restaurant" className="btn btn-blue">
              View Menu
            </a>
          </div>

          {/* Rooms */}
          <div className="bg-dark p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-3">
              🛏 Shortlet Rooms
            </h3>
            <p className="text-gray-300 mb-4">
              Cozy accommodation for travelers & couples.
            </p>
            <a
              href="https://wa.me/2348036245880"
              className="btn btn-gold"
            >
              Book Room
            </a>
          </div>
        </div>
      </section>

      {/* RESTAURANT */}
      <section id="restaurant" className="py-20 px-6">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Our Menu
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div>
            <h3 className="font-bold">Nigerian Classics</h3>
            <p>Jollof Rice, Fried Rice, Pepper Soup</p>
          </div>

          <div>
            <h3 className="font-bold">Grills</h3>
            <p>Grilled Chicken, Fish, BBQ</p>
          </div>
        </div>
      </section>

      {/* ROOMS */}
      <section id="rooms" className="py-20 bg-black px-6">
        <h2 className="text-3xl text-center mb-10 font-bold">
          Shortlet Rooms
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-dark p-6 rounded-xl">
            <h3>Standard Room</h3>
            <p>From ₦15,000/night</p>
          </div>

          <div className="bg-dark p-6 rounded-xl">
            <h3>Executive Room</h3>
            <p>From ₦20,000/night</p>
          </div>

          <div className="bg-dark p-6 rounded-xl">
            <h3>VIP Suite</h3>
            <p>From ₦25,000/night</p>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Host Your Event
        </h2>

        <p className="mb-6 text-gray-300">
          Birthdays, corporate events, private parties.
        </p>

        <a
          href="https://wa.me/2348036245880"
          className="btn btn-primary"
        >
          Plan Your Event
        </a>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-black px-6">
        <h2 className="text-3xl text-center mb-10 font-bold">
          Contact Us
        </h2>

        <div className="text-center">
          <p>📍 94 Iju Road, Ifako-Ijaiye, Lagos</p>
          <p>📞 0803 624 5880</p>

          <div className="mt-6 flex justify-center gap-4">
            <a
              href="tel:+2348036245880"
              className="btn btn-primary"
            >
              Call Now
            </a>

            <a
              href="https://wa.me/2348036245880"
              className="btn btn-blue"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center p-6 text-gray-400">
        © 2026 Cozy Vibes Vault
      </footer>
    </main>
  );
}