import { useNavigate } from "react-router-dom";
import { Trasition } from "../transition";
// import axios from "axios";

const LandingPage = () => {
  const navigate = useNavigate();


  async function handlePlay()
  {
    
    navigate("/signUp");
        
  }

  return (
    <div onClick={() => handlePlay()} className="isolate flex h-screen relative w-full">
      <img
        className="absolute z-10 h-12 w-7 md:h-22 md:w-13 lg:h-20 lg:w-11 m-3 md:m-10 drop-shadow-lg/40 "
        src="/media/Broot.png"
        alt="Broot"
      />
      <button
        type="button"
        onClick={() => handlePlay()}
        className="absolute z-10 flex justify-end w-full h-fit bottom-0 p-3 pointer-events-none"
      >
        <div
          className="pointer-events-auto text-[20px] md:text-[35px] lg:text-[35px] md:px-10 lg:py-5 lg:px-15 flex h-fit items-center rounded-lg border-2 border-zinc-300 bg-zinc-100 px-9 py-3 text-zinc-900 font-[700] cursor-pointer hover:bg-white gap-2 shadow-[0_6px_0_#61616a,0_10px_22px_rgba(9,9,11,0.5)] transition-all duration-150 active:translate-y-[4px] active:shadow-[0_2px_0_#27272a,0_4px_10px_rgba(9,9,11,0.4)]"
        >
          Play
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="size-6 md:size-8 lg:size-10 shrink-0"
          >
            <path
              fill="currentColor"
              d="M46.5 3h7v6.5H60v6.5h-6.5v5.5h-7V16H40V9.5h6.5V3z"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
              d="M50 21c-5.6 3-9.2 8.2-9.2 14.2 0 6.3 4 12.2 9.2 17.6 5.2-5.4 9.2-11.3 9.2-17.6 0-6-3.6-11.2-9.2-14.2z"
            />
            <path
              fill="currentColor"
              d="M50 26.8c2.1 2.3 3 5 3 7.8 0 3-1.1 5.5-3 7.4-1.9-1.9-3-4.4-3-7.4 0-2.8.9-5.5 3-7.8z"
            />
            <path fill="currentColor" d="M48.2 52h3.6v15h-3.6z" />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              d="M41.2 40.2C33.8 32 23 29 14.5 33.5 6 38 4 48.5 8.5 57c3 5.5 6.8 9.2 10.5 12"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              d="M58.8 40.2C66.2 32 77 29 85.5 33.5 94 38 96 48.5 91.5 57c-3 5.5-6.8 9.2-10.5 12"
            />
            <path
              fill="currentColor"
              d="M44.2 62.5c-1-12.3-6.4-21.8-15.7-24.8-8.3-2.7-16.2 2-17.2 9.8-1 7.4 4.8 13.8 12.2 17.8 6.4-1.8 13.3-2.8 20.7-2.8z"
            />
            <path
              fill="currentColor"
              d="M55.8 62.5c1-12.3 6.4-21.8 15.7-24.8 8.3-2.7 16.2 2 17.2 9.8 1 7.4-4.8 13.8-12.2 17.8-6.4-1.8-13.3-2.8-20.7-2.8z"
            />
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M17.5 68.5C34 62.5 66 62.5 82.5 68.5l-1.7 18C66 96.5 34 96.5 19.2 86.5l-1.7-18zm6.7 7.7c13.8-4.7 37.8-4.7 51.6 0 .8 1.4.4 3-1 3.3-13.3-4.2-36.3-4.2-49.6 0-1.4-.3-1.8-1.9-1-3.3zm0 7.6c13.8-4.7 37.8-4.7 51.6 0 .8 1.4.4 3-1 3.3-13.3-4.2-36.3-4.2-49.6 0-1.4-.3-1.8-1.9-1-3.3z"
            />
          </svg>
        </div>
      </button>

      <div className="absolute inset-0 z-0 flex flex-row bg-[url(/media/image.png)] bg-center bg-cover bg-no-repeat">
        <div className="flex justify-end items-center bg-gradient-to-r from-zinc-300 to-zinc-100 backdrop-blur-md h-full w-[60%] md:w-[56%]">
          <span className="-translate-y-3 text-[100px] md:text-[150px] lg:text-[200px] text-zinc-950 font-[300] h-60 ml-30 ">
            CHE
          </span>
        </div>
        <div className="flex  h-full items-center flex-grow bg-black/70">
          <span className="-translate-y-3 text-[100px] md:text-[150px] lg:text-[200px] text-white font-[300] h-60 ">
            SS
          </span>
          <span className="absolute -translate-y-3 text-[10px] md:text-[15px] lg:text-[20px] text-zinc-100 font-[300] mt-6 md:mt-32 lg:mt-62 ml-3  ">Where Every Move Matters</span>
              
        </div>
      </div>
    </div>
  );
};

export default Trasition(LandingPage);
