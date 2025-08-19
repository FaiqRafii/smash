import DataImage from './data'

function App() {
  return (
    <>
      <div className="hero grid grid-cols-1 pt-10 items-center xl:gap-0 gap-6 md:grid-cols-2">
        <div>
          <div className='flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl'>
            <img src={DataImage.HeroImage} alt="Hero Image" className='w-10 rounded-md'/>
            <q>Kode yang indah, lahir dari ketekunan😍</q>
          </div>
          <h1 className='text-5xl/tight font-bold mb-6'>Hi, Saya Faiq Rafii</h1>
          <p className='text-base/loose mb-6 opacity-50'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Exercitationem quisquam quas quaerat consectetur ad voluptatibus aliquam. Odio sunt consequuntur dolore facere ratione, numquam earum ipsa voluptates suscipit provident porro nobis!</p>
          <div className='flex items-center gap-2 sm:gap-4'>
            <a href="#" className='bg-violet-700 p-4 rounded-2xl hover:bg-violet-600'>
              Download CV<i className="ri-download-line ri-lg"></i>
            </a>
            <a href="#" className='bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600'>
              Lihat Proyek<i className="ri-download-line ri-lg"></i>
            </a>
          </div>
        </div>
        <img src={DataImage.HeroImage} alt="Hero Image" className='w-[500px] md:ml-auto'/>
      </div>
    </>
  )
}

export default App