import myLogo from "./assets/innolinx.png";
import myPhoto from "./assets/D_T.jpg";
function App() {
  return (
    <div className="container mx-auto p-5 md:p-0">
      <header className="text-md md:text-lg font-normal text-slate-600">
        <section className="md:h-screen grid md:grid-cols-2 justify-items-center items-center">
          <div >
            <img className="w-40 mb-4" src={myLogo} alt="My Logo" />
            <h1 className="mb-4 text-4xl md:text-6xl font-bold text-slate-800 tracking-tight">
              Become a successful developer to have several projects and solve
              them
            </h1>
            <p className="mb-4">
              Join ou team an get advantage of these system that is really spot
              on and be one of the best engineers who works early morning fo the
              sake of success
            </p>
            <ul className="flex gap-6">
              <li className="bg-sky-500 hover:bg-sky-600 text-white py-4 px-8 rounded inline-block">
                <a href="#">Link 1</a>
              </li>
              <li className="bg-slate-400 hover:bg-slate-500 text-white py-4 px-8 rounded inline-block">
                <a href="#">Link 2</a>
              </li>
            </ul>
          </div>
          <img className="w-3/4 rounded-lg" src={myPhoto} alt="My Photo" />
        </section>
      </header>
      <main>
        <section>
          <div className="overflow-hidden bg-white py-24 sm:py-32">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
      <div className="lg:pr-8 lg:pt-4">
        <div className="lg:max-w-lg">
          
          <p className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">A better workflow</p>
          <p className="mt-6 text-lg/8 text-gray-700">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate blanditiis ratione.</p>
          <dl className="mt-10 max-w-xl space-y-8 text-base/7 text-gray-600 lg:max-w-none">
            <div className="relative pl-9">
              <dt className="inline font-semibold text-gray-900">
                <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" className="absolute left-1 top-1 size-5 text-indigo-600">
                  <path d="M5.5 17a4.5 4.5 0 0 1-1.44-8.765 4.5 4.5 0 0 1 8.302-3.046 3.5 3.5 0 0 1 4.504 4.272A4 4 0 0 1 15 17H5.5Zm3.75-2.75a.75.75 0 0 0 1.5 0V9.66l1.95 2.1a.75.75 0 1 0 1.1-1.02l-3.25-3.5a.75.75 0 0 0-1.1 0l-3.25 3.5a.75.75 0 1 0 1.1 1.02l1.95-2.1v4.59Z" clip-rule="evenodd" fill-rule="evenodd" />
                </svg>
                Push to deploy.
              </dt>
              <dd className="inline">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate blanditiis ratione.</dd>
            </div>
            <div className="relative pl-9">
              <dt className="inline font-semibold text-gray-900">
                <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" className="absolute left-1 top-1 size-5 text-indigo-600">
                  <path d="M10 1a4.5 4.5 0 0 0-4.5 4.5V9H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.5V5.5A4.5 4.5 0 0 0 10 1Zm3 8V5.5a3 3 0 1 0-6 0V9h6Z" clip-rule="evenodd" fill-rule="evenodd" />
                </svg>
                SSL certificates.
              </dt>
              <dd className="inline">Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.</dd>
            </div>
            <div className="relative pl-9">
              <dt className="inline font-semibold text-gray-900">
                <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" className="absolute left-1 top-1 size-5 text-indigo-600">
                  <path d="M4.632 3.533A2 2 0 0 1 6.577 2h6.846a2 2 0 0 1 1.945 1.533l1.976 8.234A3.489 3.489 0 0 0 16 11.5H4c-.476 0-.93.095-1.344.267l1.976-8.234Z" />
                  <path d="M4 13a2 2 0 1 0 0 4h12a2 2 0 1 0 0-4H4Zm11.24 2a.75.75 0 0 1 .75-.75H16a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75h-.01a.75.75 0 0 1-.75-.75V15Zm-2.25-.75a.75.75 0 0 0-.75.75v.01c0 .414.336.75.75.75H13a.75.75 0 0 0 .75-.75V15a.75.75 0 0 0-.75-.75h-.01Z" clip-rule="evenodd" fill-rule="evenodd" />
                </svg>
                Database backups.
              </dt>
              <dd className="inline">Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </div>
</div>

        </section>

        <section className="flex justify-center mb-64">
          <div className="bg-sky-500 max-w-3xl rounded-md p-12 text-white text-center">
            <h2 className="text-pretty text-4xl font-bold tracking-tight mb-4">It is time to boost your career</h2>
            <p className="mb-4">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate blanditiis ratione.</p>
          <a className="bg-white text-sky-500 hover:bg-sky-700 py-4 px-8 rounded-md inline-block mb-4" href="#">Get started</a>
          </div>
        </section>
      </main>

      <footer className="text-center">
        € 2025 innolinx company. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
