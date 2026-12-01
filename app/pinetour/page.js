"use client";

import { useState } from "react";
import { FirstStep } from "./components/FirstStep";
import { SecondStep } from "./components/SecondStep";
import { ThirdStep } from "./components/ThirdStep";
import { LastStep } from "./components/LastStep";

export default function Home() {
  const INITIAL_INFO = {
    tour: "",
    date: "",
    fullName: "",
    phone: "",
    persons: 1,
  };

  const [step, setStep] = useState(1);
  const [tourInfo, setTourInfo] = useState(INITIAL_INFO);

  const handleOnChange = (event) => {
    const { value, name } = event.target;
    const newInfo = { ...tourInfo, [name]: value };
    setTourInfo(newInfo);
  };

  const handleReset = () => {
    setTourInfo(INITIAL_INFO);
    setStep(1);
  };

  const editInfo = (event) => {
    event.preventDefault();
    setStep((prev) => prev - 1);
  };

  const goToStep = (targetStep) => {
    setStep(targetStep);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStep((prev) => prev + 1);
  };

  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <h1 className="text-2xl font-bold">✈️ PineTour захиалга</h1>
      <p className="mt-1 text-sm text-slate-500">
        Аяллаа сонгоод, 3 алхмаар захиална уу
      </p>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <FirstStep tourInfo={tourInfo} handleOnChange={handleOnChange} />
        )}
        {step === 2 && (
          <SecondStep
            tourInfo={tourInfo}
            handleOnChange={handleOnChange}
            editInfo={editInfo}
          />
        )}
        {step === 3 && (
          <ThirdStep
            tourInfo={tourInfo}
            editInfo={editInfo}
            goToStep={goToStep}
          />
        )}
        {step === 4 && <LastStep date={tourInfo.date} onReset={handleReset} />}
      </form>
    </main>
  );
}
