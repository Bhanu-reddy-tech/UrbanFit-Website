import { Link } from "react-router-dom";
import "../../styles/Home.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const Home = () => {

  const heroImages = [
  "https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGFudHxlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c2hvZXxlbnwwfHwwfHx8MA%3D%3D",
];

  return (

    <div className="home">

      <section className="hero">

        <div className="hero-text">

          <h1>Wear the Trend. Own the Moment ⌚</h1>

          <p>Shop trending sportswear, casual outfits,
             smartwatches, and footwear at the best prices.</p>

          <Link to="/products" className="hero-btn">Explore Now</Link>

        </div>

 <div className="hero-image">

      <Swiper modules={[Autoplay]} slidesPerView={1} loop={true} allowTouchMove={false}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}>

        {heroImages.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt={`slide-${index}`} />
          </SwiperSlide>
        ))}

      </Swiper>

    </div>

      </section>

      <section className="categories">
        <h2>Discover Your Fit</h2>

        <div className="category-grid">
          {[
            { name: "T-Shirt", img: "https://sportscorner.qa/media/catalog/product/cache/79d48e83850b5fb72f5e01b7ff7455ae/D/C/DC5094_010_1_d7c4.jpg" },
            { name: "Pants", img: "https://www.crossjeans.com/cdn/shop/files/E_195_102_cross_jeans_UD2024_1_1445x.jpg?v=1721727147" },
            { name: "Smartwatch", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3L3VahD7pbKrTiEoqB2BFAJaUXDggVVIOZQ&s" },
            { name: "Shoes", img: "https://imagescdn.reebok.in/img/app/product/9/921249-11559843.jpg?auto=format&w=390" }
          ].map((item, index) => (

            <div className="category-card" key={index}>

              <div className="card-img">
                <img src={item.img} alt={item.name} />
              </div>

              <h3>{item.name}</h3>

            </div>
          ))}

        </div>

      </section>

      <section className="featured">
        <h2>Popular Products</h2>

        <Swiper modules={[Autoplay]} spaceBetween={20} slidesPerView={3} loop={true}
          autoplay={{ delay: 2000 }}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}

          className="product-swiper"
        >
          {[
            {
              name: "Adidas Essentials Tee",
              price: "₹1299",
              img: "https://assets.adidas.com/images/w_600,f_auto,q_auto/bbe83716c9b445788164add700bb7c54_9366/Essentials_3-Stripes_Tee_Blue_HE4410_01_laydown.jpg",
            },
            {
              name: "Wrangler Regular Jeans",
              price: "₹2799",
              img: "https://www.crossjeans.com/cdn/shop/files/E_195_102_cross_jeans_UD2024_1_1445x.jpg?v=1721727147",
            },
            {
              name: "Apple Watch Series 9",
              price: "₹39,999",
              img: "https://www.imagineonline.store/cdn/shop/files/Apple_Watch_Series_9_LTE_45mm_Midnight_Aluminium_Midnight_Sport_Band_PDP_Image_Position-1__en-IN.jpg?v=1759734062",
            },
            {
              name: "Nike Air Running Shoes",
              price: "₹5,999",
              img: "https://assets.ajio.com/medias/sys_master/root/20230928/NSZz/651502ceafa4cf41f514b5a0/-473Wx593H-469547075-black-MODEL.jpg",
            }
          ].map((product, index) => (

            <SwiperSlide key={index}>

              <div className="slider-card">

                <div className="card-img">
                  <img src={product.img} alt={product.name} />
                </div>

                <h4>{product.name}</h4>
                <p>{product.price}</p>
                <Link to="/products">View</Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="why-us">

        <h2>Why Shop With Us ?</h2>

        <div className="why-grid">

            <div>👕 Everyday Wear</div>
            <div>🚚 Super Fast Shipping</div>
            <div>💳 Affordable Price</div>
            <div>⭐ Quality You Can Trust</div>

        </div>

      </section>

      <section className="cta">

        <h2>Find Your Perfect Fit Today</h2>
        <Link to="/products" className="cta-btn">Shop Now</Link>

      </section>

    </div>
  );
  
};

export default Home;
