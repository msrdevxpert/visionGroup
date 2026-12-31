"use client";
import logo from "@/public/images/visionGroupLogo.png";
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
   const [formData, setFormData] = useState({
    email: "",
    name: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/newsletter/subscribe`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            name: formData.name || undefined, // optional
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data?.message || "Subscription failed");

      alert("Subscribed successfully! 🎉");

      setFormData({ email: "", name: "" });
    } catch (err: any) {
      alert(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <footer className="footer position-relative">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 left-col pe-0">
            <div>
              <div className="cta reveal reveal--left reveal--overlay">
                <div className="cta-content">
                  <h2 className="mb-2 fade_up_anim">Start Your Journey Today with us</h2>
                  <p className="mb-3 mb-xl-4 fade_up_anim" data-delay=".3">
                    Ready to embrace the power of the sun? Take the first step towards a sustainable future by switching to solar energy. Here is it start now!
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
        <div className="container footer-up">
          <div className="row g-3 g-lg-4">
            <div className="col-md-6 col-xl-3">
              <div className="footer-card fade_up_anim">
                <a href="#">
                  <Image src={logo} className="img-fluid mb-4" alt="" />
                </a>
                <p className="mb-4 pb-lg-3 text-white">VisionGroup is a forward-thinking company focused on sustainable
  energy and smart technology solutions. We work with passion and
  responsibility to deliver reliable solar, water and green innovation
  services that create long-term value for homes, businesses and
  communities.</p>
                <ul className="social-link">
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
            <div className="col-md-6 col-xl-3">
              <div className="footer-card fade_up_anim" data-delay=".2">
                <h3 className="text-white pb-3">Quik Link</h3>
                <ul className="contact list-unstyled quick-link">
                  <li>
                    <Link href={getPath("/about-us")}>About us</Link>
                  </li>
                  <li>
                    <Link href={getPath("/services")}>Services</Link>
                  </li>
                  <li>
                    <Link href={getPath("/projects")}>Projects</Link>
                  </li>
                  <li>
                    <Link href={getPath("/blogs")}>Blog</Link>
                  </li>
                  <li>
                    <Link href={getPath("/contact")}>Contact us</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-xl-3">
              <div className="footer-card fade_up_anim" data-delay=".4">
                <h3 className="text-white pb-3">Contact</h3>
                <ul className="contact">
                  <li className="contact-item">
                    <div className="contact-icon">
                      <i className="ti ti-phone-call"></i>
                    </div>
                    <div className="d-flex flex-column gap-1">
                      <a href="tel:(+91)7601955124" className="text-white">
                        (+91) 7601955124,
                      </a>
                      {/* <a href="tel:(+91)7601955124" className="text-white">
                        (+91) 7601955124
                      </a> */}
                    </div>
                  </li>
                  <li className="contact-item">
                    <div className="contact-icon">
                      <i className="ti ti-mail"></i>
                    </div>
                    <div className="d-flex flex-column gap-1">
                      <a href="mailto:info@groupvision.co.in" className="text-white">
                        info@groupvision.co.in
                      </a>
                      {/* <a href="mailto:info@example.com" className="text-white">
                        info@example.com
                      </a> */}
                    </div>
                  </li>
                  <li className="contact-item">
                    <div className="contact-icon">
                      <i className="ti ti-map-pin-search"></i>
                    </div>
                    <div className="d-flex flex-column gap-1">
                      <p className="text-white">Plot No. 676/3326, 4th Floor, South Side, Mouza-Lingipur,<br/> Sisupalgarh, Khorda, Lingaraj, Odisha, India, 751 002</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-xl-3">
             <div className="footer-card fade_up_anim" data-delay=".6">
        <h3 className="text-white mb-4">Subscribe</h3>

        <form onSubmit={handleSubscribe}>
          

          <input
            type="email"
            name="email"
            className="ps-2"
            placeholder="Your Email..."
            required
            value={formData.email}
            onChange={handleChange}
          />

          <button disabled={loading}>
            {loading ? "Submitting..." : <i className="ti ti-send"></i>}
          </button>
        </form>
      </div>
      </div>

          </div>
        </div>
        <div className="container copyright">
          <div className="row">
            <div className="col-12">
              <div className="footer-card d-flex flex-wrap gap-3 align-items-center justify-content-between px-3">
                <p className="text-white">
                  Copyright © <a href="www.visionoriginn.com">VisionGroup</a> All rights reserved.
                </p>
                <ul className="list-unstyled d-flex flex-wrap align-items-center mb-0 ps-0 gap-2">
                  {/* <li>
                    
                  </li> */}
                  <li><span className="text-white d-flex">Designed & Developed by  <Image src={Xlogo||"gr"} alt="MSR devXpert" className="ms-2 msrLogo"  />&nbsp;&nbsp;<a href="https://www.msrdevxpert.com/" target="_blank" rel="noopener noreferrer" className="text-white">MSR devXpert</a></span></li>
                  {/* <li>
                    <a href="#" className="text-white">
                      Privacy Policy
                    </a>
                  </li>
                  <li className="text-primary text-sm d-none d-sm-block">
                    <i className="ti ti-point-filled"></i>
                  </li>
                  <li>
                    <a href="#" className="text-white">
                      Terms of Service
                    </a>
                  </li> */}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
