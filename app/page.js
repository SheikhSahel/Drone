"use client";

import Image from "next/image";

import { BsTwitter, BsLinkedin } from "react-icons/bs";
import { AiOutlineGooglePlus } from "react-icons/ai";

import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import { useDarkMode } from "@/app/DarkModeContext";

import { productData, productGallery, articleData, iconList } from "@/data";
import ProductCard from "@/components/ProductCard";
import ArticleCard from "@/components/ArticleCard";
import GalleryCard from "@/components/GalleryCard";

const Home = () => {
  const { isDarkMode } = useDarkMode();

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <Navbar />
      {/* Hero Section */}
      <section className={`container mx-auto transition-colors duration-300 ${isDarkMode ? 'bg-[#0f0f0f]' : ''}`}>
        <div className="flex flex-col-reverse items-center justify-center py-32 lg:flex-row md:px-24">
          <div className="w-full flex flex-col items-center justify-center lg:items-start lg:text-left lg:w-1/2">
            <h3 className={`text-3xl font-[300] mt-16 md:text-4xl md:mt-8 xl:text-5xl transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>
              Modern Technology
            </h3>
            <h2 className={`text-[90px] tracking-wide leading-[120px] -ml-2 font-semibold lg:text-[150px] lg:leading-[150px] transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>
              Drone
            </h2>
            <p className={`max-w-xs text-center lg:text-left lg:max-w-md py-5 transition-colors duration-300 ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>
              Visual artists use drones to capture beautiful new images and
              camera angles.
            </p>
            <div onClick={() => window.open('https://www.dji.com/global/camera-drones?site=brandsite&from=nav', '_blank')}>
              <Button>View More</Button>
            </div>
          </div>
          <div className="w-full flex items-center justify-center lg:w-1/2">
            <Image
              src="/assets/drone.png"
              width={500}
              height={500}
              alt="drone"
              className="w-[300px] sm:w-[400px] md:w-[500px] lg:w-[800px]"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={`transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1a1a]' : 'bg-[#ededed]'}`}>
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center px-4 py-24 lg:flex-row lg:px-24">
            <div className="w-full flex flex-col items-center mb-16 md:items-start lg:w-1/2">
            <h2 className={`text-4xl text-center font-semibold my-5 md:text-5xl md:text-left transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>
              About <span className="text-[#db7858]">Us</span>
            </h2>
            <p className={`text-sm text-center sm:text-lg md:text-left transition-colors duration-300 ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>
              We are a leading drone technology company dedicated to bringing innovative aerial solutions to professionals and enthusiasts worldwide. Our mission is to make advanced drone technology accessible and user-friendly.
            </p>
            <p className={`my-5 text-sm text-center sm:text-lg md:text-left transition-colors duration-300 ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>
              With years of experience in the industry, we design and manufacture high-quality drones that combine cutting-edge technology with reliability and ease of use. From hobbyists to enterprise clients, we provide comprehensive solutions tailored to your needs.
            </p>
              <div onClick={() => window.open('https://www.dji.com/global/company', '_blank')}>
                <Button>Read More</Button>
              </div>
            </div>
            <div className="w-full flex items-center justify-center md:w-1/2">
              <Image
                src="/assets/about.png"
                alt="About"
                width={300}
                height={600}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="products" className={`container mx-auto py-32 transition-colors duration-300 ${isDarkMode ? 'bg-[#0f0f0f]' : ''}`}>
        {/* Product Fields */}
        <div className="flex flex-col py-16 px-5 lg:px-24">
          <div className="flex flex-col items-center md:items-start">
            <h2 className={`text-3xl font-semibold md:text-5xl transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>
              Explore Products in Different Fields
            </h2>
            <p className={`my-5 max-w-4xl text-xs sm:text-sm transition-colors duration-300 ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>
              Our diverse range of drones caters to various industries and applications. Whether you're capturing cinematic footage, conducting agricultural surveys, or managing enterprise operations, we have the perfect solution. Each product line is engineered with specific features to excel in its intended field, ensuring you get the best performance for your unique requirements.
            </p>
          </div>
          <div className="flex items-start justify-center">
            <div className="grid grid-cols-1 place-items-start gap-5 lg:grid-cols-3">
              {productData.map((product, idx) => {
                return <ProductCard key={idx} product={product} />;
              })}
            </div>
          </div>
        </div>

        {/* Gallery Fields */}
        <div id="gallery" className="flex items-center justify-center px-5 lg:px-24">
          <div className="grid gap-5 md:grid-cols-2 md:grid-rows-2 xl:grid-cols-3">
            {productGallery.map((product, idx) => {
              return (
                <GalleryCard
                  key={idx}
                  title={product.title}
                  img={product.img}
                  isInMiddle={product.isInMiddle}
                  learnMoreUrl={product.learnMoreUrl}
                  purchaseUrl={product.purchaseUrl}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Article Section */}
      <section className={`transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1a1a]' : 'bg-[#ededed]'}`}>
        <div className="container mx-auto py-32">
          <div className="flex flex-col py-16 px-5 lg:px-24">
            <h2 className={`text-4xl mb-5 md:text-5xl transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>Latest Article</h2>
            <div className="grid grid-cols-1 place-items-start gap-5 lg:grid-cols-3">
              {articleData.map((article, idx) => {
                return <ArticleCard key={idx} article={article} />;
              })}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={`container mx-auto transition-colors duration-300 ${isDarkMode ? 'bg-[#0f0f0f]' : ''}`}>
        <div className="flex flex-col items-center justify-center px-4 py-24 lg:flex-row lg:px-24">
          <div className="w-full flex flex-col items-center mb-16 md:items-start lg:w-1/2">
            <h2 className={`text-4xl text-center md:text-5xl md:text-left transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>
              Subscribe <span className="text-[#db7858]">Us</span>
            </h2>
            <p className={`my-5 text-lg text-center font-semibold md:text-left transition-colors duration-300 ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#484848]'}`}>
              Subscribe to Our Newsletter For Exclusive Offers & Latest News.
            </p>
            <p className={`text-md text-center md:text-left transition-colors duration-300 ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>
              Stay informed about the latest drone technology, product launches, special promotions, and industry insights. Join our community of drone enthusiasts and professionals who receive exclusive content, early access to new products, and special subscriber-only discounts.
            </p>
            <div className="flex flex-col items-center justify-center my-5 w-full sm:flex-row sm:items-stretch gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className={`w-full sm:flex-1 px-6 py-3 focus:outline-none focus:ring-2 focus:ring-[#db7858] transition-all duration-300 rounded sm:rounded-r-none text-sm sm:text-base ${isDarkMode ? 'bg-[#2a2a2a] text-[#e0e0e0] placeholder-[#808080]' : 'bg-[#ededed] focus:bg-white'}`}
              />
              <button style={{ cursor: 'pointer' }} className="w-full sm:w-auto px-6 py-3 text-white bg-[#db7858] hover:bg-[#c46647] transition-all duration-300 hover:shadow-lg font-medium rounded sm:rounded-l-none focus:outline-none focus:ring-2 focus:ring-[#db7858] focus:ring-offset-2 active:scale-95 text-sm sm:text-base select-none">
                Subscribe
              </button>
            </div>
          </div>
          <div className="w-full flex items-center justify-center md:w-1/2">
            <Image
              src="/assets/about.png"
              alt="About"
              width={300}
              height={600}
            />
          </div>
        </div>
      </section>

      {/* Icons Section */}
      <section className={`transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1a1a]' : 'bg-[#ededed]'}`}>
        <div className="container mx-auto py-16 sm:py-20 lg:py-24 px-5 lg:px-24">
          <div className="grid grid-cols-1 place-items-center gap-8 sm:gap-10 lg:grid-cols-2 xl:grid-cols-3">
            {iconList.map((item, idx) => {
              return (
                <div key={idx} className={`flex items-center justify-center w-full max-w-sm p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 ${isDarkMode ? 'bg-[#2a2a2a]' : 'bg-white'}`}>
                  <Image
                    src={item.icon}
                    alt="icon"
                    width={60}
                    height={60}
                    className={`w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] transition-all duration-300 hover:rotate-12 ${isDarkMode ? 'brightness-0 invert' : ''}`}
                  />

                  <div className="w-full h-full flex flex-col px-4 sm:px-6 lg:px-8">
                    <h2 className={`text-lg sm:text-xl lg:text-2xl text-center my-3 sm:my-4 font-semibold transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : 'text-black'}`}>{item.title}</h2>
                    <button 
                      onClick={() => window.open(item.url, '_blank')}
                      style={{ cursor: 'pointer' }} 
                      className="bg-zinc-900 text-white px-6 py-2 mt-2 rounded hover:bg-[#db7858] transition-all duration-300 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-zinc-900 text-sm sm:text-base font-medium select-none"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1a1a]' : 'bg-[#ededed]'}`}>
        <div className="container mx-auto px-5 lg:px-24 py-32">
          <div className="flex flex-col items-center justify-center max-w-2xl mx-auto">
            <h2 className={`text-4xl text-center font-semibold mb-5 md:text-5xl transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>
              Get In <span className="text-[#db7858]">Touch</span>
            </h2>
            <p className={`text-center mb-12 transition-colors duration-300 ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>
              Have questions about our drones? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
            
            <form className="w-full space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className={`w-full px-6 py-3 rounded focus:outline-none focus:ring-2 focus:ring-[#db7858] transition-all duration-300 ${isDarkMode ? 'bg-[#2a2a2a] text-white placeholder-white' : 'bg-white text-black placeholder-[#999]'}`}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className={`w-full px-6 py-3 rounded focus:outline-none focus:ring-2 focus:ring-[#db7858] transition-all duration-300 ${isDarkMode ? 'bg-[#2a2a2a] text-white placeholder-white' : 'bg-white text-black placeholder-[#999]'}`}
                />
              </div>
              
              <input
                type="text"
                placeholder="Subject"
                className={`w-full px-6 py-3 rounded focus:outline-none focus:ring-2 focus:ring-[#db7858] transition-all duration-300 ${isDarkMode ? 'bg-[#2a2a2a] text-white placeholder-white' : 'bg-white text-black placeholder-[#999]'}`}
              />
              
              <textarea
                placeholder="Your Message"
                rows="6"
                className={`w-full px-6 py-3 rounded focus:outline-none focus:ring-2 focus:ring-[#db7858] transition-all duration-300 resize-none ${isDarkMode ? 'bg-[#2a2a2a] text-white placeholder-white' : 'bg-white text-black placeholder-[#999]'}`}
              ></textarea>
              
              <button
                type="submit"
                style={{ cursor: 'pointer' }}
                className="w-full bg-[#db7858] text-white py-3 rounded font-medium hover:bg-[#c46647] transition-all duration-300 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#db7858] focus:ring-offset-2"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className={`container mx-auto px-5 lg:px-24 transition-colors duration-300 ${isDarkMode ? 'bg-[#0f0f0f]' : ''}`}>
        <div className="flex items-center justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-16 py-16 sm:py-20 lg:py-24 text-center md:text-left w-full max-w-6xl">
            <div className="flex flex-col space-y-2">
              <h3 className={`text-lg sm:text-xl font-semibold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>Product Categories</h3>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://store.dji.com/', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Consumer</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/ronin', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Professional</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://enterprise.dji.com/', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Enterprise</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://store.dji.com/list/accessories?from=site-nav&tab=103', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Components</p>
            </div>
            <div className="flex flex-col space-y-2">
              <h3 className={`text-lg sm:text-xl font-semibold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>Where to Buy</h3>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://store.dji.com/', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Online Store</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/where-to-buy/retail', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Retail Partners</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/where-to-buy', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Authorized Dealers</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/where-to-buy', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Find a Store</p>
            </div>
            <div className="flex flex-col space-y-2">
              <h3 className={`text-lg sm:text-xl font-semibold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>Quick Links</h3>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/global/company', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Who we are</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/contact', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Contact us</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://we.dji.com/careers', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Careers</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/partners', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Dealer Portal</p>
            </div>
            <div className="flex flex-col space-y-2">
              <h3 className={`text-lg sm:text-xl font-semibold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>Service Plan</h3>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/support', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Consumer Care</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/support/product', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Professional Support</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://enterprise.dji.com/', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Enterprise Solutions</p>
              <p style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.dji.com/service/djicare', '_blank')} className={`text-sm py-1 hover:text-[#db7858] hover:translate-x-1 transition-all duration-300 select-none ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>Extended Warranty</p>
            </div>
          </div>
        </div>
        <div className={`flex flex-col items-center justify-between py-6 sm:py-8 border-t gap-4 sm:flex-row transition-colors duration-300 ${isDarkMode ? 'border-[#2a2a2a]' : 'border-gray-200'}`}>
          <p className={`text-xs sm:text-sm text-center sm:text-left max-w-md transition-colors duration-300 ${isDarkMode ? 'text-[#e0e0e0]' : 'text-[#606060]'}`}>
            Copyright © 2025 DJI Drone Technology. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 sm:gap-5">
            <button style={{ cursor: 'pointer' }} onClick={() => window.open('https://twitter.com', '_blank')} className="p-2 rounded-full hover:bg-[#db7858] hover:text-white transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#db7858]" aria-label="Twitter">
              <BsTwitter size={20} />
            </button>
            <button style={{ cursor: 'pointer' }} onClick={() => window.open('https://plus.google.com', '_blank')} className="p-2 rounded-full hover:bg-[#db7858] hover:text-white transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#db7858]" aria-label="Google Plus">
              <AiOutlineGooglePlus size={24} />
            </button>
            <button style={{ cursor: 'pointer' }} onClick={() => window.open('https://linkedin.com', '_blank')} className="p-2 rounded-full hover:bg-[#db7858] hover:text-white transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#db7858]" aria-label="LinkedIn">
              <BsLinkedin size={20} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Home;
