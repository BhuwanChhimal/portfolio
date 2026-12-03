import React from 'react'
import { BentoGrid, BentoGridItem } from './ui/BentoGrid'
import { gridItems } from '@/data'

const Grid = () => {
  return (
    <section id="about" className="py-24 border-y border-border bg-background">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-20">
          <h2 className="section-title">About</h2>
          <p className="section-subtitle">
            Full Stack Web Developer & Technical SEO Executive from Nepal. I build
            web apps and fix the crawl, index and schema problems that stop good
            content from ranking.
          </p>
        </div>
        <BentoGrid>
            {gridItems.map(({id,title,description,className, img, imgClassName, titleClassName, spareImg })=> (
                <BentoGridItem
                    id={id}
                    key={id}
                    title={title}
                    description={description}
                    className={className}
                    img={img}
                    imgClassName={imgClassName}
                    titleClassName={titleClassName}
                    spareImg={spareImg}
                />
              )  
            )}
        </BentoGrid>
      </div>
    </section>
  )
}

export default Grid
