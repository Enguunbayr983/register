export const SecondStep = ({ tourInfo, handleOnChange, editInfo , errors}) => {
  return (
    <div className="w-full min-h-full flex justify-center items-center p-4">
      <div className="w-full max-w-md flex flex-col gap-5 rounded-2xl bg-slate-100 p-6 sm:p-8">

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <div className="w-full h-[5px] bg-sky-500 rounded-full mb-1"></div>
            <p className="text-sky-600">1. Аялал</p>
          </div>
          <div>
            <div className="w-full h-[5px] bg-sky-500 rounded-full mb-1"></div>
            <p className="font-semibold text-sky-600">2. Аялагч</p>
          </div>
          <div>
            <div className="w-full h-[5px] bg-slate-200 rounded-full mb-1"></div>
            <p className="text-slate-400">3. Баталгаажуулах</p>
          </div>
        </div>


        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-slate-700">Овог нэр</p>
            <input
              name="fullName"
              value={tourInfo.fullName}
              onChange={handleOnChange}
              type="text"
              placeholder="Дорж Бат"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
            />
            {errors.fullName && <h1 className="text-red-500">{errors.fullName}</h1>}
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-slate-700">Утас</p>
            <input
              name="phone"
              value={tourInfo.phone}
              onChange={handleOnChange}
              type="text"
              placeholder="99112233"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
            />
                        {errors.phone && <h1 className="text-red-500">{errors.phone}</h1>}
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-slate-700">Хүний тоо</p>
            <input
              name="persons"
              value={tourInfo.persons}
              onChange={handleOnChange}
              type="number"

              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
            />
                        {errors.persons && <h1 className="text-red-500">{errors.persons}</h1>}
          </div>
        </div>

        <div className="flex justify-around">
          <button
            type="button"
            onClick={editInfo}
            className="bg-none text-gray-400 px-5 py-2 rounded-xl cursor-pointer"
          >
            ← Буцах
          </button>
          <button
            type="submit"
            className="bg-sky-500 text-white px-5 py-2 rounded-xl cursor-pointer"
          >
            Дараах →
          </button>
        </div>
      </div>
    </div>
  );
};
