import { Logo } from "@/components/Logo";
import { Link, useNavigate, useLocation } from "react-router";
import { Button } from "@/components/ui/button";
import { useGalleria } from "@/stores/galleriaStore";

import logo from "@/assets/shared/logo.svg";

function Header() {
  const isRunning = useGalleria((state) => state.isRunning);
  const setIsRunning = useGalleria((state) => state.setIsRunning);
  const startTimer = useGalleria((state) => state.startTimer);
  const stopTimer = useGalleria((state) => state.stopTimer);
  const navigate = useNavigate();
  const location = useLocation();
  const isSlideshowPage = location.pathname.startsWith("/slideshow/");

  const handleClick = () => {
    if (isRunning) {
      stopTimer();
      setIsRunning(false);
    } else {
      if (!isSlideshowPage) {
        navigate("/slideshow/1");
      }

      startTimer(5000);
      setIsRunning(true);
    }
  };

  return (
    <header className="border-grey-150 flex items-center justify-between border-b p-300 md:px-500 md:pt-400 xl:py-500">
      <Link
        onClick={() => {
          setIsRunning(false);
          stopTimer();
        }}
        to={"/"}
      >
        <Logo className="h-400 xl:h-12" src={logo} alt="Galleria logo" />
      </Link>
      <Button onClick={handleClick} variant="headerNav">
        {isRunning ? "Stop slideshow" : "Start slideshow"}
      </Button>
    </header>
  );
}

export { Header };
