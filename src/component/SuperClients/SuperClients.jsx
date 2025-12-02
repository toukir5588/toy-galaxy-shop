import React from "react";

const SuperClients = () => {
  return (
    <div className=" my-20">
      <h1 className="text-3xl font-bold my-10 text-center">Our Super Clients</h1>
      <div class="bg-gradient-to-r flex justify-around items-center flex-col lg:flex-row from-orange-500 to-red-600 p-6 rounded-lg shadow-lg relative w-full ">
        <div class="text-white text-left p-4 flex-1">
          <h2 class="text-4xl font-bold">Meet Our Super Clients</h2>
          <p class="mt-2 text-sm">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form, by injected
            humour, or randomised words which don't look even slightly
            believable.
          </p>
          <button class="mt-4 bg-white text-orange-500 font-semibold py-2 px-4 rounded">
            Show All
          </button>
        </div>
        <div className="flex-1 flex justify-end ">
          <div className="avatar-group -space-x-6">
            <div className="avatar">
              <div className="w-12">
                <img src="https://i.ibb.co.com/RpdKDVxn/Clint-Stanaway-Image-22-e1684188942720-1270x1280.jpg" />
              </div>
            </div>
            <div className="avatar">
              <div className="w-12">
                <img src="https://i.ibb.co.com/jkSTMM5B/images.jpg" />
              </div>
            </div>
            <div className="avatar">
              <div className="w-12">
                <img src="https://i.ibb.co.com/p6DPYKYp/images.jpg" />
              </div>
            </div>
            <div className="avatar">
              <div className="w-12">
                <img src="https://i.ibb.co.com/gbPjpcb0/aj-Cv-Jg4a-400x400.jpg" />
              </div>
            </div>
            <div className="avatar">
              <div className="w-12">
                <img src="https://i.ibb.co.com/RGRKG5Sh/b1a2c895-c040-468f-9921-e8f6b6a6eca5.jpg" />
              </div>
            </div>
            <div className="avatar">
              <div className="w-12">
                <img src="https://i.ibb.co.com/CsNgfXrz/1517746837474.jpg" />
              </div>
            </div>
            <div className="avatar avatar-placeholder">
              <div className="bg-neutral text-neutral-content w-12">
                <span>+99</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperClients;
