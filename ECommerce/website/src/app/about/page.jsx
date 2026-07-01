import React from 'react'
import BreadCrum from '../common/BreadCrum'

export default function page() {
  return (
    <>
     <BreadCrum />
      {/* About Us start */}

      <div className='w-[1116px]  mx-auto pt-[25px]'>
        <img
          src="/Images/AboutUS-1.jpg"
          className='w-[100%]'
        />
        {/* Welcome to Monsta! start */}
        <div className='w-[1116px] text-center '>
          <h1 className='text-[24px]  font-bold pt-[10px] pb-[10px]'>
            Welcome to Monsta!
          </h1>

          <p className='text-[14px] text-[#5a5a5a]  pb-[25px]'>
            Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat,
            vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit
            praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi. Nam liber tempor cum soluta nobis
            eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum. Typi non habent claritatem
            insitam, est usus legentis in iis qui facit eorum claritatem.
          </p>

          <span className='text-[14px] text-[#c09578] font-italic'>
            “There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.”
          </span>
        </div>
        {/* Welcome to Monsta! end */}

      </div>


      {/* Why chose us? start */}
      <div className='w-[1116px]  mx-auto pt-[25px]'>

        <div className='w-[1116px] text-center '>

          <h2 className='text-[24px]  font-bold pt-[10px] pb-[10px]'>
            Why chose us?
          </h2>

          <div className='w-[1116px] flex justify-evenly'>

            <div className='w-[380px]  '>
              <img
                className='mx-auto'
                src='/Images/AboutUS-2.jpg'
              />
              <h3 className='text-[14px] font-semibold'>
                Creative Design
              </h3>

              <p className='p-[5px]'>
                Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim
              </p>

            </div>

            <div className='w-[380px] '>
              <img
                className='mx-auto'
                src='/Images/AboutUS-3.jpg'
              />
              <h3 className='text-[14px] font-semibold '>
                100% Money Back Guarantee
              </h3>

              <p className='p-[5px]'>
                Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim
              </p>

            </div>

            <div className='w-[380px] '>
              <img
                className='mx-auto'
                src='/Images/AboutUS-4.jpg'
              />
              <h3 className='text-[14px] font-semibold '>
                Online Support 24/7
              </h3>

              <p className='p-[5px]'>
                Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim
              </p>

            </div>

          </div>

          <div className='w-[1116px] flex justify-between pt-[35px]'>

            <div className='w-[380] p-[10px]'>
              <img
                src='/Images/AboutUS-5.jpg'
              />
              <h4 className='text-[14px] font-semibold pt-[15px]'>
                What Do We Do?
              </h4>
              <p className='font-[5px]'>Mirum est notare quam littera gothica, quam nunc putamus parum claram,
                anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.
              </p>
            </div>

            <div className='w-[380] p-[10px]'>
              <img
                src='/Images/AboutUS-6.jpg'
              />
              <h4 className='text-[14px] font-semibold pt-[15px]'>
                Our Mission
              </h4>
              <p className='font-[5px]'>Mirum est notare quam littera gothica, quam nunc putamus parum claram,
                anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.
              </p>
            </div>

            <div className='w-[380] p-[10px]'>
              <img
                src='/Images/AboutUS-7.jpg'
              />
              <h4 className='text-[14px] font-semibold pt-[15px]'>
                History Of Us
              </h4>
              <p className='font-[5px]'>Mirum est notare quam littera gothica, quam nunc putamus parum claram,
                anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.
              </p>
            </div>

          </div>
        </div>
      </div>
      {/* Why chose us? end  */}


      {/* About Us end */}
    </>
  )
}