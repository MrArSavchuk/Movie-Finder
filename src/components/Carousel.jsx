import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import styled from "styled-components";
import { IMG, FEATURED_LOCAL } from "../utils/data";

const Slide = styled.div`
  position:relative; height:240px; border-radius:16px; overflow:hidden;
  background:#191a1d; border:1px solid #232427;
`;
const Back = styled.img`width:100%; height:100%; object-fit:cover; filter:brightness(.7);`;
const Caption = styled.div`position:absolute; left:16px; bottom:12px; font-weight:700;`;

export default function Carousel({ items }) {
  const list = items?.length ? items : FEATURED_LOCAL;
  return (
    <Swiper spaceBetween={12} slidesPerView={1.1}>
      {list.map(x => (
        <SwiperSlide key={x.id}>
          <Slide>
            <Back src={x.backdrop_path ? `${IMG.base}${IMG.backdrop}${x.backdrop_path}` : "/placeholder.jpg"} alt={x.title || x.name}/>
            <Caption>{x.title || x.name}</Caption>
          </Slide>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
