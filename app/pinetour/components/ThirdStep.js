export const ThirdStep = ({ tourInfo, editInfo, goToStep }) => {
  const PRICES = {
    "Хөвсгөл нуур": 450000,
    "Тэрхийн цагаан нуур": 350000,
    "Хангайн нуруу": 320000,
  };

  const pricePerPerson = PRICES[tourInfo.tour] || 0;
  const totalPrice = pricePerPerson * Number(tourInfo.persons || 1);

  return (
    <div className="w-full min-h-full flex justify-center items-center p-4">
      <div className="w-full max-w-md flex flex-col gap-5 rounded-2xl bg-slate-100 p-6 sm:p-8">
        {/* Step Bar */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <div className="w-full h-[5px] bg-sky-500 rounded-full mb-1"></div>
            <p className="text-sky-600">1. Аялал</p>
          </div>
          <div>
            <div className="w-full h-[5px] bg-sky-500 rounded-full mb-1"></div>
            <p className="text-sky-600">2. Аялагч</p>
          </div>
          <div>
            <div className="w-full h-[5px] bg-sky-500 rounded-full mb-1"></div>
            <p className="font-semibold text-sky-600">3. Баталгаажуулах</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-start border border-gray-300 bg-white rounded-md p-3 text-sm">
            <div className="flex flex-col gap-1">
              <p className="text-xs text-slate-400">Аялал</p>
              <p className="font-semibold">🏔️ {tourInfo.tour}</p>
              <p className="text-xs text-slate-500">
                Явах өдөр: {tourInfo.date}
              </p>
            </div>
            <button
              type="button"
              onClick={() => goToStep(1)}
              className="text-xs text-sky-500 cursor-pointer"
            >
              Засах
            </button>
          </div>

          <div className="flex justify-between items-start border border-gray-300 bg-white rounded-md p-3 text-sm">
            <div className="flex flex-col gap-1">
              <p className="text-xs text-slate-400">Аялагч</p>
              <p className="font-semibold">
                {tourInfo.fullName} · {tourInfo.phone}
              </p>
              <p className="text-xs text-slate-500">{tourInfo.persons} хүн</p>
            </div>
            <button
              type="button"
              onClick={() => goToStep(2)}
              className="text-xs text-sky-500 cursor-pointer"
            >
              Засах
            </button>
          </div>

          <div className="flex justify-between items-center bg-sky-50 border border-sky-200 rounded-md p-3 text-sm">
            <p className="text-slate-500">
              {pricePerPerson.toLocaleString()}₮ × {tourInfo.persons}
            </p>
            <p className="font-bold text-base">
              {totalPrice.toLocaleString()}₮
            </p>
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
            Захиалах ✓
          </button>
        </div>
      </div>
    </div>
  );
};
