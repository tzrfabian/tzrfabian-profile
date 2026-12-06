"use client";

import { useState } from "react";
import Image from "next/image";
import image from "../../public/img_pic.jpg";

export default function ProfileImageFlip() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative aspect-[4/5] [perspective:1000px]">
      <button
        type="button"
        aria-label={isFlipped ? "Show main profile photo" : "Show alternate profile photo"}
        aria-pressed={isFlipped}
        onClick={() => setIsFlipped((flipped) => !flipped)}
        className="group absolute inset-0 block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
      >
        <div
          data-flipped={isFlipped}
          className="absolute inset-0 [transform-style:preserve-3d] transition-transform duration-700 ease-in-out data-[flipped=true]:[transform:rotateY(180deg)] [@media(hover:hover)]:group-hover:[transform:rotateY(180deg)] motion-reduce:transition-none"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-slate-800 [backface-visibility:hidden]">
            <Image
              src={image}
              alt="Fabian pic"
              fill
              priority
              quality={100}
              sizes="(min-width: 1024px) 352px, (min-width: 768px) 304px, 280px"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-slate-800 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <Image
              src="/images/image-ss.png"
              alt="Fabian pic 2"
              fill
              quality={100}
              sizes="(min-width: 1024px) 352px, (min-width: 768px) 304px, 280px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </button>
    </div>
  );
}
