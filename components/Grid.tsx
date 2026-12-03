import React from 'react'
import { BentoGrid, BentoGridItem } from './ui/BentoGrid'
import { gridItems } from '@/data'

const Grid = () => {
  return (
    <section id="about" className="py-24 border-y border-border bg-secondary/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-16">
          <h2 className="section-title">About</h2>
          <p className="section-subtitle">
            Full stack developer and technical SEO executive based in Nepal. I
            bridge the gap between code and search visibility.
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
