import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "../App.css";


//Temporary demo images - replace with API later
const demoSlides = [
    "/assets/banner1.jpg",
    "/assets/banner2.jpg",
    "/assets/banner3.jpg"
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % demoSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? demoSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % demoSlides.length);
  };

  return (
    <div className="hero-slider">
      <div
        className="slider-image"
        style={{ backgroundImage: `url(${demoSlides[index]})` }}
      ></div>

      {/* LEFT ARROW */}
      <button className="slider-arrow left" onClick={prevSlide}>
        <FiChevronLeft />
      </button>

      {/* RIGHT ARROW */}
      <button className="slider-arrow right" onClick={nextSlide}>
        <FiChevronRight />
      </button>

      {/* DOTS */}
      <div className="slider-dots">
        {demoSlides.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}