export const ThirdStep = () => {
  return (
    <div className="w-full min-h-full flex justify-center items-center p-4">
      <div className="w-full max-w-md flex flex-col gap-5 rounded-2xl bg-slate-100 p-6 sm:p-8">
        <div className="flex flex-col gap-3">
          <p className="text-lg font-semibold text-slate-800">
            Step 3/3 Connection
          </p>
          <div className="w-full h-[5px] bg-slate-200 rounded-full "></div>
        </div>

        <div></div>
        <div></div>

        <div className="flex justify-around">
          <button className="bg-none text-gray-400 px-5 py-2 rounded-xl">
            Go Back
          </button>
          <button className="bg-green-700 text-white px-5 py-2 rounded-xl">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
