export const SecondStep = ({ handleOnChange, editInfo, errors, personalInfo }) => {
  return (
    <div className="w-full min-h-full flex justify-center items-center p-4">
      <div className="w-full max-w-md flex flex-col gap-5 rounded-2xl bg-slate-100 p-6 sm:p-8">
        <div className="flex flex-col gap-3">
          <p className="text-lg font-semibold text-slate-800">
            Step 2/3 Connection
          </p>
          <div className="w-full h-[5px] bg-slate-200 rounded-full "></div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-slate-700">Age</p>
              <input
                onChange={handleOnChange}
                value={personalInfo.age}
                name="age"
                type="text"
                placeholder="19"
                className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
              />
                {errors.age && <h1 className="text-red-500">{errors.age}</h1>}
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-slate-700">City</p>
              <input
                onChange={handleOnChange}
                value={personalInfo.city}
                name="city"
                type="text"
                placeholder="Ulaanbaatar"
                className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
              />
                {errors.city && <h1 className="text-red-500">{errors.city}</h1>}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-slate-700">Goal</p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  onChange={handleOnChange}
                  type="radio"
                  name="goal"
                  value="Become Programmist"
                  className="appearance-none w-5 h-5 rounded-full border border-slate-300 bg-white checked:bg-black checked:border-black transition-colors cursor-pointer"
                />

                <span className="text-sm">Become Programmist</span>
              </div>

              <div className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  onChange={handleOnChange}
                  type="radio"
                  name="goal"
                  value="Start your own business"
                  className="appearance-none w-5 h-5 rounded-full border border-slate-300 bg-white checked:bg-black checked:border-black transition-colors cursor-pointer"
                />

                <span className="text-sm">Start your own Business</span>
              </div>

              <div className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  onChange={handleOnChange}
                  type="radio"
                  name="goal"
                  value="Hobby"
                  className="appearance-none w-5 h-5 rounded-full border border-slate-300 bg-white checked:bg-black checked:border-black transition-colors cursor-pointer"
                />

                <span className="text-sm">Hobby</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-around">
          <button
            type="button"
            onClick={editInfo}
            className="bg-none text-gray-400 px-5 py-2 rounded-xl cursor-pointer"
          >
            🔙Go Back
          </button>
          <button
            type="submit"
            className="bg-green-700 text-white px-5 py-2 rounded-xl cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
