interface ProjectContainerProps {
  title: string;
  description: string;
  date: string;
  imageUrl: string;
  link?: string;
}

export default function ProjectContainer({ 
  title, 
  description, 
  date, 
  imageUrl,
  link 
}: ProjectContainerProps) {
  return (
    <div className="content-stretch flex flex-col gap-6 items-start justify-start relative shrink-0 w-full" data-name="Project Container">
      <div 
        className="aspect-[640/364.645] bg-center bg-no-repeat bg-size-[107.38%_108.76%] relative rounded-[12px] shrink-0 w-full" 
        data-name="Project Image"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      >
        <div 
          aria-hidden="true" 
          className="absolute border border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[12px]" 
        />
      </div>
      
      <div className="content-stretch flex gap-8 items-center justify-start relative shrink-0 w-full" data-name="Project Info Container">
        <div className="basis-0 content-stretch flex font-sans gap-[31px] grow items-center justify-start leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-nowrap" data-name="Project Link Container">
          <div className="relative shrink-0 text-[24px] text-black">
            <p className="leading-[normal] text-nowrap whitespace-pre">{title}</p>
          </div>
          <div className="opacity-50 relative shrink-0 text-[12px] text-[rgba(36,43,48,0.87)]">
            <p className="leading-[1.4] text-nowrap whitespace-pre">[ → ]</p>
          </div>
        </div>
        
        <div className="content-stretch flex flex-col font-sans gap-2 items-start justify-start leading-[0] not-italic relative shrink-0 text-[16px] text-black text-nowrap" data-name="Project Details Container">
          <div className="relative shrink-0">
            <p className="leading-[normal] text-nowrap whitespace-pre">{description}</p>
          </div>
          <div className="opacity-30 relative shrink-0">
            <p className="leading-[normal] text-nowrap whitespace-pre">{date}</p>
          </div>
        </div>
      </div>
    </div>
  );
}