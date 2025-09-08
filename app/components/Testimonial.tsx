import React from 'react';

interface TestimonialProps {
  name: string;
  position: string;
  testimonial: string;
  avatarUrl?: string;
}

export function Testimonial({ 
  name, 
  position, 
  testimonial,
  avatarUrl 
}: TestimonialProps) {
  return (
    <div className="content-stretch flex gap-8 items-start justify-start relative shrink-0 w-full">
      <div className="basis-0 content-stretch flex flex-col gap-6 grow items-start justify-center min-h-px min-w-px relative shrink-0">
        <div className="relative shrink-0 size-[38.438px]">
          {avatarUrl && (
            <div className="absolute inset-[-10.41%_-15.61%_-20.81%_-15.61%]">
              <img 
                src={avatarUrl} 
                alt={`${name} avatar`}
                className="block max-w-none size-full"
              />
            </div>
          )}
        </div>
        <div className="font-sans leading-[0] not-italic relative shrink-0 text-[16px] text-black text-nowrap">
          <p className="leading-[normal] whitespace-pre">{name}</p>
        </div>
        <div className="font-mono leading-[0] not-italic opacity-50 relative shrink-0 text-[12px] text-[rgba(36,43,48,0.87)] text-nowrap uppercase">
          <p className="leading-[1.4] whitespace-pre">[ {position} ]</p>
        </div>
      </div>
      <div className="flex flex-col font-serif justify-end leading-[1.6] not-italic relative shrink-0 text-[#131313] text-[16px] w-60">
        <p className="mb-0">{testimonial}</p>
      </div>
    </div>
  );
}

export function TestimonialSection({ children }: { children: React.ReactNode }) {
  return (
    <div className="content-stretch flex flex-col gap-6 items-start justify-start relative shrink-0 w-full">
      {React.Children.map(children, (child, index) => (
        <React.Fragment key={index}>
          {child}
          {index < React.Children.count(children) - 1 && (
            <div className="w-[640px] h-[2px] bg-gray-400 my-6"></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}