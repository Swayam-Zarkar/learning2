import React from 'react'
import {ArrowUpRight} from 'lucide-react'
import { ArrowRight } from 'lucide-react'
const App = () => {
  return (
    <div className='bg-gray-200 h-auto w-screen   p-10 pr-20 pl-20 '>
        <div className=' p-6 h-40 flex ml-5'>
          <img src='https://tse3.mm.bing.net/th/id/OIP.NuOdrgTWCAtZHApKu_I-rgHaDt?pid=Api&P=0&h=180' className='h-28 w-30  rounded-full ' />
          <div className='flex flex-col ml-8 mt-3 '>
          <h1 className='text-5xl'>Swayam Zarkar</h1>
          <h2 className='ml-5 text-xl font-light'> Ambitious Coder and Developer</h2>
          </div>
        </div>

        <div className='bg-white mt-5 p-20 pt-10 h-150'>
          <div className='flex justify-between '>
            <button className='bg-black text-white p-5 rounded-full'>Target Audience</button>
            <button className='bg-gray-400 text-black p-5 rounded-full'>Digital Platform</button>
          </div>
          <div className='flex mt-5 h-110 '>
            <div className=' w-1/3 pt-5 flex justify-between flex-col'>
              <div>
                <h1 className='text-5xl font-bold '>Prospective customer segmentation</h1>
              <h3 className='align-baseline mt-9 text-wrap'>Lorem ipsum, dolor sit amet cons
                ectetur adipis. Et perferend
                is tempjfwklfjqkdfk  dwhfiwncsdkjcbqihtus consequ</h3>
                </div>
                <ArrowUpRight className='mb-0'size={76} strokeWidth={3} />
            </div>
            <div className=' w-2/3 flex flex-row gap-4 ' >

              <div className='w-1/3  rounded-4xl overflow-hidden relative '>
                  <img className='h-full w-full object-cover' src='https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
                  <div className='absolute h-full w-full top-0 left-0  p-8 flex justify-between flex-col'>
                  <button className='bg-white rounded-4xl h-10 w-10'>1</button>
                  <div className='flex justify-between flex-col'>
                  <p  className='text-white '>Lorem ipsum dolopa,ebitis 
                  sequi porros accusantium ad expedita?</p>
                  <div className='flex flex-row gap-0.01 '>
                  <button className='bg-blue-400 w-50 rounded-4xl'>Satisfied</button>
                  <button className='bg-blue-400 rounded-4xl p-3'><ArrowRight size={28} /></button>
                  </div>
                  </div>
                  </div>
              </div>

             <div className='w-1/3  rounded-4xl overflow-hidden relative '>
                  <img className='h-full w-full object-cover' src='https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
                  <div className='absolute h-full w-full top-0 left-0  p-8 flex justify-between flex-col'>
                  <button className='bg-white rounded-4xl h-10 w-10'>2</button>
                  <div className='flex justify-between flex-col'>
                  <p  className='text-white '>Lorem ipsum dolopa,ebitis 
                  sequi porros accusantium ad expedita?</p>
                  <div className='flex flex-row gap-0.01 '>
                  <button className='bg-amber-600 w-50 rounded-4xl'>Satisfied</button>
                  <button className='bg-amber-600 rounded-4xl p-3'><ArrowRight size={28} /></button>
                  </div>
                  </div>
                  </div>
              </div>
              <div className='w-1/3  rounded-4xl overflow-hidden relative '>
                  <img className='h-full w-full object-cover' src='https://plus.unsplash.com/premium_photo-1731355865761-69e8d539e328?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
                  <div className='absolute h-full w-full top-0 left-0  p-8 flex justify-between flex-col'>
                  <button className='bg-white rounded-4xl h-10 w-10'>3</button>
                  <div className='flex justify-between flex-col'>
                  <p  className='text-white '>Lorem ipsum dolopa,ebitis 
                  sequi porros accusantium ad expedita?</p>
                  <div className='flex flex-row gap-0.01 '>
                  <button className='bg-yellow-600 w-50 rounded-4xl'>Satisfied</button>
                  <button className='bg-yellow-600 rounded-4xl p-3'><ArrowRight size={28} /></button>
                  </div>
                  </div>
                  </div>
              </div>

 

            </div>
          </div>
        </div>

      

    </div>
  )
}

export default App