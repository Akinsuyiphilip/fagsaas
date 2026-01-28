import Navbar from "./components/Navbar";
import bgPattern from "./assets/BGPattern.svg";
import userIcon from "./assets/RImages.svg";
import { HiArrowSmRight } from "react-icons/hi";
import rocketIcon from "./assets/rocketIcon.svg";
import Rimages from "./assets/blaImage.svg";
import illuminate from "./assets/illuminate.svg";
import elevate from "./assets/elevate.svg";
import SICicon from "./assets/SICicon.svg";
import DMSicon from "./assets/DMSicon.svg";
import ATIicon from "./assets/ATIicon.svg";
function App() {
  return (
    <>
      <div className="relative min-h-screen w-full m-0 overflow-x-hidden">
        <div className="h-fit" style={{ backgroundImage: `url(${bgPattern})` }}>
          <div className="px-4 md:px-12 lg:px-24 py-6">
            <Navbar />

            <section className="my-20">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="h-[40px] w-full max-w-[350px] rounded-full bg-[#42602762] flex items-center justify-between px-2 border border-[#426027]">
                  <div>
                    <img src={userIcon} alt="userIcon" className="h-8 w-20" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs md:text-sm font-medium text-[#E1FFC7]">
                      what Others would say About Us
                    </span>
                    <HiArrowSmRight size={20} />
                  </div>
                </div>

                <h1 className="text-3xl md:text-5xl lg:text-8xl font-extrabold md:w-2/4 lg:w-2/3">
                  <span className="text-[#A9FF5C]"> GROW SALES </span>WITH OUR
                  STRATEGY FIRST APPROACH
                </h1>
                <p className="text-sm font-medium text-[#979F90] w-full md:w-2/3 lg:w-1/3 mx-auto">
                  Forge's sales and marketing solutions are strategically
                  assigned each month to adapt quickly and hit your goals.
                </p>
                <button className="bg-[#A9FF5C] text-[#090D06] px-4 py-2 rounded-lg">
                  Book a Free Consultation
                </button>
              </div>
            </section>
          </div>
        </div>

        <section className="px-4 flex flex-col w-full md:px-12 lg:px-24 py-6">
          <div className="w-1/2 mb-10">
            <h1 className="text-2xl mb-2 md:text-4xl lg:text-6xl font-extrabold">
              {" "}
              Strategic{" "}
              <span className="text-[#A9FF5C]">
                {" "}
                Sales <br /> Growth{" "}
              </span>
              Catalyst
            </h1>
            <p className="text-sm w-2/3 font-medium text-[#979F90]">
              By seamlessly integrating data-driven insights, market
              intelligence, and a deep understanding of your business, we propel
              your sales to new heights.
            </p>
          </div>
          <div className="bg-[#E1FFC7] w-full h-fit flex rounded-4xl">
            <div className="px-10 py-15 w-1/2">
              <img src={rocketIcon} alt="rocketIcon" className="mb-10" />

              <h2 className="text-[#356905] text-lg md:text-2xl lg:text-6xl mb-4 font-extrabold">
                Fueling Progress with a Strategic Foundation for Growth
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl font-normal text-[#090D06]">
                As a dynamic and forward-thinking powerhouse, we specialize in
                meticulously crafting innovative strategies that transcend
                conventional norms. Our commitment lies not only in meeting
                immediate sales objectives but in strategically positioning
                businesses for sustained success in the ever-evolving market
                landscape.
              </p>
            </div>
            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              {/* Using standard img tag for now as simple import */}
              <img
                src={Rimages}
                alt="Abstract Green Waves"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Card 2: Illuminating Pathways (Orange) */}
            <div className="bg-[#FFCAA6] flex flex-col h-full min-h-[150px] rounded-4xl">
              <div className="w-full h-1/2 mb-10">
                <img
                  src={illuminate}
                  alt="Orange Abstract"
                  className="h-full w-full object-cover rounded-4xl"
                />
              </div>
              <div className="p-8 md:px-10 md:py-3">
                <h2 className="text-[#683015] text-2xl md:text-3xl lg:text-4xl md:pr-32 font-extrabold uppercase mb-4">
                  Illuminating Pathways for Business Triumphs
                </h2>
                <p className="text-[#3E1A0C] text-sm md:text-base font-medium md:pr-32">
                  We craft success through strategies integrating data-driven
                  insights and deep understanding of each client's unique
                  business landscape.
                </p>
              </div>
            </div>

            {/* Card 3: Elevating Achievements (Yellow) */}
            <div className="bg-[#FFCAA6] flex flex-col h-full min-h-[150px] rounded-4xl">
              <div className="w-full h-1/2 mb-10">
                <img
                  src={elevate}
                  alt="Yellow Abstract"
                  className="h-full w-full object-cover rounded-4xl"
                />
              </div>
              <div className="p-8 md:px-9 md:py-3">
                <h2 className="text-[#683015] text-2xl md:text-3xl lg:text-4xl md:pr-32 font-extrabold uppercase mb-4">
                  Elevating Achievements Through Collaboration
                </h2>
                <p className="text-[#3B320B] text-sm md:text-base font-medium md:pr-32">
                  We don't just work for our clients, we work with them. We
                  thrive on collaboration, building strong partnerships to
                  understand each business's nuances.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#090D06] py-20 px-4 md:px-12 lg:px-24">
          <div className="flex flex-col items-center text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold uppercase leading-none text-white font-[Anton] md:w-2/3">
              Innovative <span className="text-[#A9FF5C]">Solutions Hub</span>
            </h1>
            <p className="text-[#979F90] mt-6 text-sm md:text-base font-medium max-w-2xl">
              From strategic consulting to seamless execution, we're your
              partners in unlocking unparalleled success. Elevate your business
              experience with our dynamic services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: Strategic Insight Consulting */}
            <div className="bg-[#DAFDB9] rounded-[2.5rem] p-10 flex flex-col items-center text-center h-full">
              <div className="mb-8 w-40 h-40 flex items-center justify-center">
                <img
                  src={SICicon}
                  alt="Strategic Insight Consulting"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#356905] text-2xl font-extrabold uppercase leading-tight mb-4">
                Strategic Insight Consulting
              </h3>
              <p className="text-[#090D06] text-sm font-medium">
                Our seasoned experts analyze market trends, assess competition,
                and delve into your business dynamics to provide actionable
                insights.
              </p>
            </div>

            {/* Card 2: Dynamic Marketing Solutions */}
            <div className="bg-[#DAFDB9] rounded-[2.5rem] p-10 flex flex-col items-center text-center h-full border border-[#6f56ce]">
              <div className="mb-8 w-40 h-40 flex items-center justify-center">
                <img
                  src={DMSicon}
                  alt="Dynamic Marketing Solutions"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#356905] text-2xl font-extrabold uppercase leading-tight mb-4">
                Dynamic Marketing Solutions
              </h3>
              <p className="text-[#090D06] text-sm font-medium">
                We elevate your brand with engaging digital campaigns, tailored
                content, and innovative strategies to boost engagement and
                maximize reach.
              </p>
            </div>

            {/* Card 3: Agile Technology Integration */}
            <div className="bg-[#DAFDB9] rounded-[2.5rem] p-10 flex flex-col items-center text-center h-full">
              <div className="mb-8 w-40 h-40 flex items-center justify-center">
                <img
                  src={ATIicon}
                  alt="Agile Technology Integration"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#356905] text-2xl font-extrabold uppercase leading-tight mb-4">
                Agile Technology Integration
              </h3>
              <p className="text-[#090D06] text-sm font-medium">
                Stay ahead with cutting-edge tech. From cloud solutions to
                AI-driven automation, empowering your business in the digital
                landscape.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
