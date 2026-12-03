import { FaLocationArrow } from "react-icons/fa6";

import { socialMedia } from "@/data";
import MagicButton from "./ui/MagicButton";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border bg-background" id="contact">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="section-title lg:max-w-[45vw]">
            Ready to take <span className="text-primary">your</span> digital
            presence to the next level?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Web development or technical SEO — reach out today and let&apos;s
            discuss how I can help you achieve your goals.
          </p>
          <a href="mailto: bhuwanchhimal@gmail.com" className="mt-8 block">
            <MagicButton
              title="Let's get in touch"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>
        <div className="flex md:flex-row flex-col justify-between items-center pt-12 border-t border-border">
          <p className="md:text-base text-sm text-muted-foreground">
            Copyright © {new Date().getFullYear()} Bhuwan Chhimal
          </p>

          <div className="flex items-center md:gap-4 gap-6 mt-6 md:mt-0">
            {socialMedia.map((info) => (
              <div
                key={info.id}
                className="w-10 h-10 cursor-pointer flex justify-center items-center rounded-lg border border-border bg-background hover:bg-secondary transition-colors"
              >
                <a href={info.link} target="_blank" rel="noopener noreferrer">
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
