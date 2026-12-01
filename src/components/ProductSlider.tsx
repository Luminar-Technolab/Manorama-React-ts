import Swiper from "swiper";
// import { Navigation,Pagination,Autoplay } from "swiper/modules";
import "swiper/css"
import { useEffect, useRef } from "react";
import "swiper/css/navigation"
import "swiper/css/pagination"
import { Pagination,Navigation } from "swiper/modules";

function ProductSlider() {
    const swiperRef = useRef<HTMLDivElement | null>(null)
    useEffect(()=>{
        if (!swiperRef.current) return;
        const swiper = new Swiper(swiperRef.current,{
            modules:[Navigation,Pagination],
            slidesPerView:2,
            spaceBetween:20,
            navigation:true,
            pagination:{
                clickable:true
            },
            breakpoints:{
            768:{
                slidesPerView:3
            }
        }
        }
        )
        return ()=>{
            swiper.destroy(true,true)
        }
    },[])
    return (
        <div ref={swiperRef} className="swiper">
  
  <div className="swiper-wrapper">
    {
        ["Laptop","Mobile","AC","TV","Camera"].map(product=>(
            <div key={product} className="swiper-slide">
                <div className="card mx-2 p-5">
                    <h3> {product} </h3>
                </div>
            </div>
        ))
    }
    
    
  </div>

  <div className="swiper-button-prev"></div>
  <div className="swiper-button-next"></div>

  <div className="swiper-pagination"></div>
</div>
    )
}
export default ProductSlider