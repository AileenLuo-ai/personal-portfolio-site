import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Gallery from "./components/Gallery";
import Button from "./components/Button";
import { Testimonial, TestimonialSection } from "./components/Testimonial";

export default function Home() {
  return (
    <div
      className="flex min-h-screen bg-[#eceae4]"
      data-name="home"
      data-node-id="168:32988"
    >
      {/* Navigation Sidebar */}
      <div className="fixed left-[115.5px] top-[59px] w-[156px] h-[894px] z-10">
        <Navigation />
      </div>

      {/* Main Content Container */}
      <div className="flex-1 flex justify-center ml-[271.5px]">
        <div
          className="bg-[#fbf8ef] w-full max-w-[1213px] min-h-screen"
          style={{ width: "64vw", maxWidth: "1213px" }}
        >
          <div
            className="pt-[59px] px-8 min-h-[5817px]"
            data-name="body"
            data-node-id="168:32990"
          >
            {/* Hero Section */}
            <div className="w-full h-[446px] mb-[153px]">
              <Hero />
            </div>

            {/* About Section */}
            <div
              className="w-[640px] mx-auto mb-[238px]"
              data-name="hero"
              data-node-id="168:33064"
            >
              <div className="mb-[48px]">
                <div className="flex items-center justify-between mb-[48px]">
                  <h2 className="font-sans text-[24px] text-black leading-normal">
                    about me
                  </h2>
                  <Button variant="primary">contact</Button>
                </div>
                <div className="border-t border-black"></div>
              </div>

              <div className="flex gap-8">
                <div className="flex-1">
                  <div className="mb-4">
                    <div className="w-[67px] h-[46px] bg-[#eceae4] rounded-lg mb-2"></div>
                    <p className="font-sans text-[16px] text-[rgba(36,43,48,0.87)] leading-[1.4]">
                      hi, i'm aileen wanying luo (she/her). i specialize in
                      crafting identity systems and software interfaces.
                    </p>
                  </div>
                </div>

                <div className="flex-1">
                  <p className="font-sans text-[16px] text-[rgba(36,43,48,0.87)] leading-[1.4]">
                    product design positions i've held over the past few years,
                    focusing on user experience and system design.
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery Section */}
            <div
              className="w-full mb-[153px] h-[329px]"
              data-name="Container"
              data-node-id="168:33076"
            >
              <Gallery />
            </div>

            {/* Projects Section */}
            <div className="w-[640px] mx-auto mb-[153px]">
              <Projects />
            </div>

            {/* Testimonials Section */}
            <div
              className="w-[640px] mx-auto mb-[153px]"
              data-name="Container"
              data-node-id="168:33517"
            >
              <div className="content-stretch flex flex-col font-sans gap-2 items-center justify-center leading-[0] not-italic relative shrink-0 w-[369px] mb-12">
                <div className="relative shrink-0 text-[24px] text-black w-full">
                  <p className="leading-[normal]">testimonials</p>
                </div>
                <div className="opacity-80 relative shrink-0 text-[16px] text-[rgba(36,43,48,0.87)] w-full">
                  <p className="leading-[1.4]">
                    product design positions i've held over the past few years.
                  </p>
                </div>
              </div>

              <TestimonialSection>
                <Testimonial
                  name="david"
                  position="art director @roblox"
                  testimonial="i like companies that cares about delight as much as i do. 

i'm most drawn to congee with century eggs & collaborative work that enables a high degree of craft."
                  avatarUrl="/114663d084d48182bf346906087d445820f2f6c8.svg"
                />
                <Testimonial
                  name="brandon"
                  position="designer @linkedin"
                  testimonial="i like companies that cares about delight as much as i do. 

i'm most drawn to congee with century eggs & collaborative work that enables a high degree of craft."
                  avatarUrl="/114663d084d48182bf346906087d445820f2f6c8.svg"
                />
                <Testimonial
                  name="aadil"
                  position="marketing @runpod"
                  testimonial="i like companies that cares about delight as much as i do. 

i'm most drawn to congee with century eggs & collaborative work that enables a high degree of craft."
                  avatarUrl="/707c608db7df7b169c01f6142c8bda69efd504e6.svg"
                />
              </TestimonialSection>
            </div>

            {/* Additional Work Section */}
            <div
              className="w-[640px] mx-auto mb-[153px]"
              data-name="Container"
              data-node-id="168:33569"
            >
              <div className="mb-12">
                <h2 className="font-sans text-[24px] text-black leading-normal mb-2">
                  more work
                </h2>
                <p className="font-sans text-[16px] text-[rgba(36,43,48,0.87)] leading-[1.4] max-w-[294px]">
                  additional projects and collaborations.
                </p>
              </div>

              {/* Featured Project */}
              <div className="flex gap-6 mb-12">
                <div className="w-[187px] h-[131px] bg-gray-200 rounded-[12px]"></div>
                <div className="flex-1">
                  <p className="font-sans text-[14px] text-[rgba(36,43,48,0.87)] leading-normal mb-2">
                    2023 - Present
                  </p>
                  <h3 className="font-sans text-[16px] text-black leading-normal mb-4">
                    Personal Portfolio Redesign
                  </h3>
                  <p className="font-sans text-[16px] text-[rgba(36,43,48,0.87)] leading-[1.4]">
                    A complete redesign of my personal portfolio focusing on
                    clean typography, thoughtful interactions, and a cohesive
                    design system.
                  </p>
                </div>
              </div>

              {/* Project List */}
              <div className="space-y-6">
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-8">
                    <span className="font-sans text-[24px] text-black leading-normal">
                      side projects
                    </span>
                    <span className="font-sans text-[12px] text-[rgba(36,43,48,0.87)] opacity-50 leading-[1.4]">
                      [ → ]
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-[16px] text-black leading-normal">
                      various personal projects
                    </p>
                    <p className="font-sans text-[16px] text-black opacity-30 leading-normal">
                      2022 - 2024
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200"></div>

                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-8">
                    <span className="font-sans text-[24px] text-black leading-normal">
                      design systems
                    </span>
                    <span className="font-sans text-[12px] text-[rgba(36,43,48,0.87)] opacity-50 leading-[1.4]">
                      [ → ]
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-[16px] text-black leading-normal">
                      various personal projects
                    </p>
                    <p className="font-sans text-[16px] text-black opacity-30 leading-normal">
                      2021 - 2023
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200"></div>

                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-8">
                    <span className="font-sans text-[24px] text-black leading-normal">
                      open source
                    </span>
                    <span className="font-sans text-[12px] text-[rgba(36,43,48,0.87)] opacity-50 leading-[1.4]">
                      [ → ]
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-[16px] text-black leading-normal">
                      various personal projects
                    </p>
                    <p className="font-sans text-[16px] text-black opacity-30 leading-normal">
                      2022 - 2024
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div
              className="w-full bg-black text-white p-8"
              data-name="Container"
              data-node-id="168:33604"
            >
              <div className="flex items-center justify-between mb-8">
                <p className="font-sans text-[14px] leading-normal">
                  thanks for taking the time to review my work. let's create
                  something amazing together.
                </p>
                <div className="flex gap-4">
                  <Button variant="footer">resume</Button>
                  <Button variant="footer">linkedin</Button>
                  <Button variant="footer">email</Button>
                </div>
              </div>
              <div className="h-[1065px] bg-gradient-to-b from-black to-gray-900"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
