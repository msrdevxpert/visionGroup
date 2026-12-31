"use client";

import LogoBlack from "@/public/images/visionGroupLogo.png";
import Xlogo from "@/public/images/X Logo.png";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
const Footer = () => {
  const pathname = usePathname() || "/";
const firstSegment = pathname.split("/").filter(Boolean)[0] || "";

const websitePaths = ["solar", "agriculture", "civil"];

const basePath = websitePaths.includes(firstSegment)
  ? `/${firstSegment}`
  : "";

const getPath = (path: string) => `${basePath}${path}`;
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
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,   // 👈 ONLY email
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data?.message || "Subscription failed");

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
                  <h2 className="mb-2 fade_up_anim">Take the First Step Today</h2>
                  <p className="pb-lg-3 mb-3 mb-xl-4 fade_up_anim" data-delay=".3">
                    Ready to seek expert legal guidance? Don&apos;t hesitate. Take the first step towards resolving your legal matters by contacting our team of dedicated attorneys.
                  </p>
                  <Link href="/contact-us" className="black-btn">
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
            <div className="col-md-4 col-xl-3">
              <div className="footer-card px-2 pe-xxl-5 fade_up_anim">
                <a href="#">
                  <Image src={LogoBlack} className="img-fluid mb-4" alt="" />
                </a>
                <p className="mb-4 pb-lg-3 text-n500">Welcome to Solarox, where legal expertise meets personalized service. We are a team of highly skilled attorneys dedicated to providing</p>
                <ul className="social-link two">
                  <li>
                    <a href="#">
                      <i className="ti ti-brand-facebook"></i>
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="ti ti-brand-instagram"></i>
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="ti ti-brand-linkedin"></i>
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="ti ti-brand-twitter"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-8 col-xl-9">
              <div className="navigate-part">
                 <div className="top">
        <div className="row">
          <div className="col-lg-6">
            <h2 className="fade_up_anim fw-normal text-n500">
              Subscribe to our newsletter for the latest updates
            </h2>
          </div>

          <div className="col-lg-6">
            <div className="d-flex justify-content-end">
              <form className="two" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className="ps-2 text-black placeholder-gray-500"
                  placeholder="Your Email..."
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <button disabled={loading}>
                  {loading ? "..." : <i className="ti ti-send"></i>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
                <div className="row g-3 g-lg-0">
                  <div className="col-sm-6 col-xl-3 fade_up_anim">
                    <h4 className="mb-4 text-n500">Quick Link</h4>
                    <ul className="navigation-links">
                      <li>
                        <Link href="/"> Home</Link>
                      </li>
                      <li>
                        <Link href={getPath("/about-us")}> About Us</Link>
                      </li>
                      <li>
                        <Link href={getPath("/services")}> Service</Link>
                      </li>
                      <li>
                        <Link href={getPath("/blogs")}> Blog</Link>
                      </li>
                      <li>
                        <Link href={getPath("/contact")}>Contact us</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="col-sm-6 col-xl-3 fade_up_anim" data-delay=".2">
                    <h4 className="mb-4 text-n500">Pages</h4>
                    <ul className="navigation-links">
                      <li>
                        <Link href="/"> Projects</Link>
                      </li>
                      {/* <li>
                        <Link href="/about-us"> Project Details</Link>
                      </li> */}
                      <li>
                        <Link href={getPath("/blogs")}> Blog</Link>
                      </li>
                      <li>
                        <Link href={getPath("/faqs")}> Faqs</Link>
                      </li>
                      <li>
                        <Link href={getPath("/contact")}> Contact us</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="col-sm-6 col-xl-3 fade_up_anim" data-delay=".4">
                    <h4 className="mb-4 text-n500">Shop</h4>
                    <ul className="navigation-links">
                      <li>
                        <Link href={getPath("/products")}> Products</Link>
                      </li>
                      {/* <li>
                        <Link href="/about-us"> Product Details</Link>
                      </li>
                      <li>
                        <Link href="/services"> Cart</Link>
                      </li>
                      <li>
                        <Link href="/blog-standard"> Billing &amp; Address</Link>
                      </li>
                      <li>
                        <Link href="/contact-us"> Payment</Link>
                      </li> */}
                    </ul>
                  </div>
                  <div className="col-sm-6 col-xl-3 fade_up_anim" data-delay=".6">
                    <div className="flex-grow-1">
                      <h4 className="pb-3 text-n500">Contact</h4>
                      <ul className="contact-two mb-0">
                        <li className="contact-item">
                          <div className="contact-icon">
                            <i className="ti ti-phone-call"></i>
                          </div>
                          <div className="d-flex flex-column gap-1">
                            <a href="tel:(+91) 7601955124">(+91) 7601955124</a>
                            {/* <a href="tel:(808)555-0111">(302) 555-0107</a> */}
                          </div>
                        </li>
                        <li className="contact-item">
                          <div className="contact-icon">
                            <i className="ti ti-mail"></i>
                          </div>
                          <div className="d-flex flex-column gap-1">
                            <a href="mailto:info@groupvision.co.in">http://www.info@groupvision.co.in</a>
                            {/* <a href="mailto:info@example.com">info@example.com</a> */}
                          </div>
                        </li>
                        <li className="contact-item">
                          <div className="contact-icon">
                            <i className="ti ti-map-pin-search"></i>
                          </div>
                          <div className="d-flex flex-column gap-1">
                            <p>Plot No. 676/3326, 4th Floor, South Side, Mouza-Lingipur,<br/> Sisupalgarh,  Khorda, Lingaraj, Odisha, India, 751 002</p>
                            <p>3890 Poplar Dr.</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="copyright-two d-flex flex-wrap gap-3 align-items-center justify-content-between px-3">
            <p>
              Copyright ©
              <Link href="/" className="text-secondary3">
                VisionGroup&nbsp;
              </Link>
              All rights reserved.
            </p>
            <ul className="list-unstyled d-flex flex-wrap align-items-center mb-0 ps-0 gap-2">
                               <li><span className="text-white d-flex">Designed & Developed by  <Image src={Xlogo||"gr"} alt="MSR devXpert" className="ms-2 msrLogo"  /><a href="https://www.msrdevxpert.com/" target="_blank" rel="noopener noreferrer" className="text-white">MSR devXpert</a></span></li>

            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
