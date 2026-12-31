
"use client";

import LogoBlack from "@/public/images/visionGroupLogo.png";
import Xlogo from "@/public/images/X Logo.png";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Footer = () => {
  const pathname = usePathname() || "/";

  // Get current website base path
  const firstSegment = pathname.split("/").filter(Boolean)[0] || "";

  const websitePaths = ["solar", "agriculture", "civil"];

  const basePath = websitePaths.includes(firstSegment)
    ? `/${firstSegment}`
    : "";

  // Dynamic footer routes
  const getPath = (path: string) => {
    return `${basePath}${path}`;
  };

  const homePath = basePath || "/";

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/newsletter/subscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "Subscription failed");
      }

      alert("Subscribed successfully! 🎉");
      setEmail("");

    } catch (err: any) {
      alert(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="footer footer-two position-relative">

      <div className="container-fluid content">
        <div className="row">
          <div className="col-12 left-col pe-0">
            <div>
              <div className="cta reveal reveal--left reveal--overlay">
                <div className="cta-content">

                  <h2 className="mb-2 fade_up_anim">
                    Take the First Step Today
                  </h2>

                  <p
                    className="pb-lg-3 mb-3 mb-xl-4 fade_up_anim"
                    data-delay=".3"
                  >
                    Ready to seek expert legal guidance? Don&apos;t hesitate.
                    Take the first step towards resolving your legal matters
                    by contacting our team of dedicated attorneys.
                  </p>

                  <Link href={getPath("/contact")} className="black-btn">
                    Contact Us <i className="ti ti-arrow-up-right"></i>
                  </Link>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="position-relative overflow-x-hidden">

        <div className="footer-two-inner content">

          <div className="row g-3 g-lg-0">

            {/* COMPANY INFORMATION */}
            <div className="col-md-4 col-xl-3">

              <div className="footer-card px-2 pe-xxl-5 fade_up_anim">

                <Link href={homePath}>
                  <Image
                    src={LogoBlack}
                    className="img-fluid mb-4"
                    alt="VisionGroup Logo"
                  />
                </Link>

                <p className="mb-4 pb-lg-3 text-n500">
                  Welcome to Vision Group — delivering innovative, reliable
                  solutions across solar, civil, and tech services with
                  professionalism, integrity, and customer-focused excellence.
                </p>

                <ul className="social-link two">

                  <li>
                    <a href="#" aria-label="Facebook">
                      <i className="ti ti-brand-facebook"></i>
                    </a>
                  </li>

                  <li>
                    <a href="#" aria-label="Instagram">
                      <i className="ti ti-brand-instagram"></i>
                    </a>
                  </li>

                  <li>
                    <a href="#" aria-label="LinkedIn">
                      <i className="ti ti-brand-linkedin"></i>
                    </a>
                  </li>

                  <li>
                    <a href="#" aria-label="Twitter">
                      <i className="ti ti-brand-twitter"></i>
                    </a>
                  </li>

                </ul>

              </div>
            </div>

            {/* NAVIGATION SECTION */}
            <div className="col-md-8 col-xl-9">

              <div className="navigate-part">

                {/* NEWSLETTER */}
                <div className="top">

                  <div className="row">

                    <div className="col-lg-6">

                      <h2 className="fade_up_anim fw-normal text-n500">
                        Subscribe to our newsletter for the latest updates
                      </h2>

                    </div>

                    <div className="col-lg-6">

                      <div className="d-flex justify-content-end">

                        <form
                          className="two"
                          onSubmit={handleSubscribe}
                        >

                          <input
                            type="email"
                            className="ps-2 text-black placeholder-gray-500"
                            placeholder="Your Email..."
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />

                          <button
                            type="submit"
                            disabled={loading}
                          >
                            {loading ? (
                              "..."
                            ) : (
                              <i className="ti ti-send"></i>
                            )}
                          </button>

                        </form>

                      </div>

                    </div>

                  </div>

                </div>

                {/* FOOTER LINKS */}
                <div className="row g-3 g-lg-0">

                  {/* QUICK LINKS */}
                  <div className="col-sm-6 col-xl-2 fade_up_anim">

                    <h4 className="mb-4 text-n500">
                      Quick Link
                    </h4>

                    <ul className="navigation-links">

                      <li>
                        <Link href={homePath}>
                          Home
                        </Link>
                      </li>

                      <li>
                        <Link href={getPath("/about-us")}>
                          About Us
                        </Link>
                      </li>

                      <li>
                        <Link href={getPath("/services")}>
                          Service
                        </Link>
                      </li>

                      <li>
                        <Link href={getPath("/blogs")}>
                          Blog
                        </Link>
                      </li>

                      <li>
                        <Link href={getPath("/contact")}>
                          Contact us
                        </Link>
                      </li>

                    </ul>

                  </div>

                  {/* PAGES */}
                  <div
                    className="col-sm-6 col-xl-2 fade_up_anim"
                    data-delay=".2"
                  >

                    <h4 className="mb-4 text-n500">
                      Pages
                    </h4>

                    <ul className="navigation-links">

                      <li>
                        <Link href={getPath("/projects")}>
                          Projects
                        </Link>
                      </li>

                      <li>
                        <Link href={getPath("/blogs")}>
                          Blog
                        </Link>
                      </li>

                      <li>
                        <Link href={getPath("/faqs")}>
                          Faqs
                        </Link>
                      </li>

                      <li>
                        <Link href={getPath("/contact")}>
                          Contact us
                        </Link>
                      </li>

                    </ul>

                  </div>

                  {/* SHOP */}
                  <div
                    className="col-sm-6 col-xl-2 fade_up_anim"
                    data-delay=".4"
                  >

                    <h4 className="mb-4 text-n500">
                      Shop
                    </h4>

                    <ul className="navigation-links">

                      <li>
                        <Link href={homePath}>
                          Products
                        </Link>
                      </li>

                    </ul>

                  </div>

                  {/* CONTACT INFORMATION */}
                  <div
                    className="col-sm-6 col-xl-3 fade_up_anim"
                    data-delay=".6"
                  >

                    <div className="flex-grow-1">

                      <h4 className="pb-3 text-n500">
                        Contact
                      </h4>

                      <ul className="contact-two mb-0">

                        {/* PHONE */}
                        <li className="contact-item">

                          <div className="contact-icon">
                            <i className="ti ti-phone-call"></i>
                          </div>

                          <div className="d-flex flex-column gap-1">

                            <a href="tel:+917601955124">
                              (+91) 7601955124
                            </a>

                          </div>

                        </li>

                        {/* EMAIL */}
                        <li className="contact-item">

                          <div className="contact-icon">
                            <i className="ti ti-mail"></i>
                          </div>

                          <div className="d-flex flex-column gap-1">

                            <a href="mailto:info@groupvision.co.in">
                              info@groupvision.co.in
                            </a>

                          </div>

                        </li>

                        {/* ADDRESS */}
                        <li className="contact-item">

                          <div className="contact-icon">
                            <i className="ti ti-map-pin-search"></i>
                          </div>

                          <div className="d-flex flex-column gap-1">

                            <p>
                              Plot No. 676/3326, 4th Floor, South Side,
                              Mouza-Lingipur,
                              <br />
                              Sisupalgarh, Khorda, Lingaraj, Odisha,
                              India, 751 002
                            </p>

                          </div>

                        </li>

                      </ul>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* COPYRIGHT */}
          <div className="copyright-two d-flex flex-wrap gap-3 align-items-center justify-content-between px-3">

            <p>

              Copyright ©{" "}

              <Link href={homePath} className="text-secondary3">
                VisionGroup&nbsp;
              </Link>

              All rights reserved.

            </p>

            <ul className="list-unstyled d-flex flex-wrap align-items-center mb-0 ps-0 gap-2">

              <li>

                <span className="d-flex ms-5">

                  Designed &amp; Developed by

                  <Link
                    href="https://www.msrdevxpert.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <Image
                      src={Xlogo}
                      alt="MSR devXpert"
                      className="ms-2 msrLogo"
                    />

                  </Link>

                  <Link
                    href="https://www.msrdevxpert.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    MSR devXpert
                  </Link>

                </span>

              </li>

            </ul>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
