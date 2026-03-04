# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

   <div className=" grid grid-cols-2 p-5">
          <div className="  w-140 h-140 shadow-amber-50 border-2 ">
            <img src={shofa} alt="" className=" w-full h-full object-cover" />
          </div>
          <div className="border-2 w-130 h-140 p-5">
            <h1>STICKER STUDIO</h1>
            <p>
              51 cm Mekka Madina Wall Sticker & Decal Self Decal Self Adhesive
              Sticker{" "}
            </p>
            <div className="bg-amber-400 w-20  flex ">
              <p>4.4 * | 64</p>
            </div>
            <div className="bg-amber-800 w-20 mt-10 ">
              <h1 className="text-white font-bold text-center">Hot Deal </h1>
            </div>
            <div className="mt-2">
              <p className=" font-bold">MRP - 50000</p>
            </div>
            <div className="w-120 mx-auto mt-5 mr-9">
              {/* Buy Button */}
              <div
                onClick={() => setOpen(!open)}
                className="h-12  bg-blue-600 rounded-2xl flex items-center justify-center text-white cursor-pointer"
              >
                {open ? "Close" : "Buy Now"}
              </div>

              {/* Expandable Div */}
              <div
                className={`bg-amber-50 shadow-2xl rounded-2xl mt-2 overflow-hidden transition-all duration-500 ${
                  open ? "h-50 p-4" : "h-0"
                }`}
              >
                <p className="text-gray-700">Product Details Here...</p>
              </div>
            </div>
            <div className="w-120 mx-auto mt-2 mr-9 font-bold text-2xl">
              Delivery details
            </div>
            <div className="w-120 h-12 mx-auto mt-2  mr-9 font-bold bg-blue-50 rounded-2xl flex text-center gap-2 ">
              <SlLocationPin className="text-center mt-2 ml-3" />
              <p className="flex items-center justify-center text-center mb-4">
                {" "}
                Location not set Select delivery location
              </p>
            </div>
            <div className="w-120 h-12 mx-auto mt-2 mr-9 font-bold bg-blue-50 rounded-2xl flex text-center gap-2 ">
              <CiDeliveryTruck className="text-center mt-2 ml-3" />
              <p className="flex items-center justify-center text-center mb-4">
                Delivery by 3 Mar,Tue
              </p>
              <br />
              <p>Order in 00h 00m 00se</p>
            </div>
            <div className="w-120 h-12 mx-auto mt-2  mr-9 font-bold bg-blue-50 rounded-2xl flex text-center gap-2 ">
              <TbPaperBag className="text-center mt-2 ml-3" />
              <p className="flex items-center justify-center text-center mb-4">
                {" "}
                Location not set Select delivery location
              </p>
            </div>
            <div className="flex justify-around">
              <div className="bg-amber-300 w-38 h-10 text-center justify-center rounded-2xl flex ">
                {/* <h1>f</h1> */}
                {/* <img src={f} alt="" className="w-5 h-6 mt-2 bg-none" /> */}
                <h1 className="font-medium text-blue-600 italic text-0.2xl tex mt-2 ">
                  Flipkart
                </h1>
              </div>
              <div className="bg-amber-300 w-38 h-10 text-center justify-center rounded-2xl flex ">
                {/* <h1>f</h1> */}
                {/* <img src={f} alt="" className="w-5 h-6 mt-2 bg-none" /> */}
                <h1 className="font-medium text-blue-600 italic text-0.2xl tex mt-2 ">
                  Flipkart
                </h1>
              </div>
            </div>
          </div>
        </div>
