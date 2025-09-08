import ProjectContainer from "./ProjectContainer";

const imgProjectImage = "/1f804d372cf4bc7d691765ef7b7f5ff8973131e2.png";

export default function Projects() {
  return (
    <div className="content-stretch flex flex-col gap-12 items-start justify-center relative size-full" data-name="Main Container" data-node-id="168:33485">
      <div className="content-stretch flex flex-col font-sans gap-2 items-start justify-start leading-[0] not-italic relative shrink-0 w-full" data-name="Header Container" data-node-id="168:33486">
        <div className="relative shrink-0 text-[24px] text-black text-nowrap" data-node-id="168:33487">
          <p className="leading-[normal] whitespace-pre">selected work</p>
        </div>
        <div className="opacity-80 relative shrink-0 text-[16px] text-[rgba(36,43,48,0.87)] w-[293.835px]" data-node-id="168:33488">
          <p className="leading-[1.4]">product design positions i've held over the past few years.</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-12 items-start justify-start relative shrink-0 w-full" data-name="Content Container" data-node-id="168:33489">
        <ProjectContainer
          title="linkedin"
          description="vr & design systems"
          date="summer '25"
          imageUrl={imgProjectImage}
        />
        <ProjectContainer
          title="roblox vr"
          description="vr & design systems"
          date="summer '23"
          imageUrl={imgProjectImage}
        />
        <ProjectContainer
          title="momento"
          description="vr & design systems"
          date="summer '25"
          imageUrl={imgProjectImage}
        />
      </div>
    </div>
  );
}