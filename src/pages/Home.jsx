import React from "react";
import {
  Hero,
  Button,
  Subtitles,
  ManInTheMiddle,
  Packages,
  CoachingBooks,
  Guidence,
  WorkOutLibrary,
  Gallery,
} from "../Components";

function Home() {
  return (
    <>
      <div className="bg-img flex justify-center items-center flex-col text-center py-24 max-sm:py-10 px-4 relative">
        <Hero
          onMyTeamClick={() => scrollToSection(myTeam)}
          heading={
            <>
              <span className="text-[#FF3131]"> Transform </span>
              with Science, <br className="hidden md:block" />
              Built by <span className="text-[#FF3131]"> Passion</span>.
            </>
          }
          paragraph={
            <>
              We use science-backed methods and passionate coaching to transform
              bodies and minds. Every <br /> program is personalized, rooted in
              research, & built to help you achieve sustainable fitness results.
            </>
          }
        />

        <Button
          className=" bg-[#FF3131] text-white my-6 py-2 px-6  text-sm sm:text-base md:text-lg"
          text={"Start Your Journey"}
        />
      </div>
      <Subtitles />
      <ManInTheMiddle />
      <Packages />
      <CoachingBooks />
      <Guidence />
      <WorkOutLibrary />
      <Gallery />
    </>
  );
}

export default Home;
