export const FirstStep = ({ handleOnChange, errors }) => {
  return (
    <div className="w-full min-h-full flex justify-center items-center p-4">
      <div className="w-full max-w-md flex flex-col gap-5 rounded-2xl bg-slate-100 p-6 sm:p-8">
        <div className="flex flex-col gap-3">
          <p className="text-lg font-semibold text-slate-800">
            Step 1/3 Connection
          </p>
          <div className="w-full h-[5px] bg-slate-200 rounded-full "></div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-slate-700">Firstname</p>
              <input
                name="firstName"
                onChange={handleOnChange}
                type="text"
                placeholder="Bat"
                className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
              />
              {errors.firstName && (
                <h1 className="text-red-500">{errors.firstName}</h1>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-slate-700">Lastname</p>
              <input
                name="lastName"
                onChange={handleOnChange}
                type="text"
                placeholder="Dorj"
                className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
              />
              {errors.lastName && (
                <h1 className="text-red-500">{errors.lastName}</h1>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-slate-700">Email</p>
            <input
              name="email"
              onChange={handleOnChange}
              type="email"
              placeholder="bat.gmail.com"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
            />
            {errors.email && <h1 className="text-red-500">{errors.email}</h1>}
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-slate-700">Phone</p>
            <input
              name="phone"
              onChange={handleOnChange}
              type="text"
              placeholder="99112233"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
            />
            {errors.phone && <h1 className="text-red-500">{errors.phone}</h1>}
          </div>
        </div>
        <button className="bg-green-700 text-white px-5 py-2 rounded-xl">
          Next
        </button>
      </div>
    </div>
  );
};
