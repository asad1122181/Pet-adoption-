import React from "react";

import Image from "next/image";

import Img1 from "../public/img/adoption/img1.png";

const Adoption = () => {
  return (
    <section className="bg-adoption bg-cover bg-center bg-no-repeat min-h-[760px] py-8 flex">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-center gap-x-16">
        {/* image */}
        <div className="flex-1 mb-6 lg:mb-0">
          <Image src={Img1} width={542} height={560} alt="" />
        </div>
        {/* text */}
        <div className="flex-1 text-cream text-center max-w-md lg:text-left lg:max-w-none">
          <h2 className="h2 mb-6">Making pet parenting easy for everyone</h2>
          <p className="mb-6">
            Finding your perfect companion is more than just a process—it's a journey. 
            We specialize in matching families with pets that fit their lifestyle, 
            ensuring every animal finds a "fur-ever" home where they can thrive and be loved.
          </p>
          <ul className="mb-[38px] flex flex-col gap-y-4 lg:list-disc lg:pl-4">
            <li>Professional Health Screening</li>
            <li>Post-Adoption Support</li>
            <li>Premium Nutrition Advice</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Adoption;
