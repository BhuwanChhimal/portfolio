import { FaLocationArrow } from "react-icons/fa6";

import { socialMedia } from "@/data";
import MagicButton from "./ui/MagicButton";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="w-full pt-20 border-t border-border" id="contact">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="heading lg:max-w-[45vw]">
            Ready to take <span className="text-primary">your</span> digital
            presence to the next level?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Web development or technical SEO — reach out today and let&apos;s
            discuss how I can help you achieve your goals.
          </p>
          <a href="mailto: bhuwanchhimal@gmail.com" className="mt-8">
            <MagicButton
              title="Let's get in touch"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>
        <div className="flex md:flex-row flex-col justify-between items-center pt-10">
          <p className="md:text-base text-sm md:font-normal font-light text-muted-foreground">
            Copyright © {new Date().getFullYear()} Bhuwan Chhimal
          </p>

          <div className="flex items-center md:gap-3 gap-6 mt-6 md:mt-0">
            {socialMedia.map((info) => (
              <div
                key={info.id}
                className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-md bg-secondary/50 rounded-lg border border-border"
              >
                <a href={info.link} target="_blank">
                  <Image src={info.img} alt={info.name} width={20} height={20} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
