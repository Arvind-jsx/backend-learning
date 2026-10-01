import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Form2 = () => {
  const [BFName, setBFName] = useState("");
  const [GrandName, setGrandName] = useState("");
  const [Hate, setHate] = useState("");
  const [SleepHours, setSleepHours] = useState("");
  const [Planet, setPlanet] = useState("");
  const [StudyHours, setStudyHours] = useState("");
  const [Loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const formHandler = (e) => {
    e.preventDefault();
    setLoading(true);
    fetch("http://localhost:5000/form2", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        BFname: BFName,
        GrandName: GrandName,
        Hate: Hate,
        SleepHours: SleepHours,
        Planet: Planet,
        StudyHours: StudyHours,
      }),
    })
      .then((response) => response.json())
      .catch((err) => {
        console.log(err);
      })
      .finally(setLoading(false));
    navigate("/form3");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f9bdc7] px-4 py-10 text-[#272c31]">
      <form className="w-full max-w-2xl border-2 border-[#303a43] bg-[##f99eae] shadow-[8px_8px_0_#303a43]">
        <div className="border-b-2 border-[#303a43] px-6 py-5 sm:px-9">
          <div className="mb-5 flex items-center justify-between border-b border-[#c9c1b0] pb-3 text-xs font-bold tracking-[0.2em] text-[#68717a]">
            <span>PERSONAL RECORD / NO. 01</span>
            <span lang="ja">昭和の記録</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="mb-1 text-xs font-bold tracking-[0.3em] text-[#a64035]">
                登録用紙
              </p>
              <h1 className="font-serif text-2xl font-bold tracking-[0.12em] sm:text-3xl">
                2. DEEP QUESTIONS
              </h1>
              <p className="mt-2 text-sm text-[#68717a]">
                Please fill in your information below.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="flex size-16 shrink-0 items-center justify-center rounded-full border-2 border-[#a64035] text-center font-serif text-xs font-bold leading-tight text-[#a64035]"
            >
              記<br />入
            </div>
          </div>
        </div>

        <div className="grid gap-x-6 gap-y-5 px-6 py-7 sm:grid-cols-2 sm:px-9">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold" htmlFor="name">
              GF/BF NAME
            </label>
            <input
              className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
              id="name"
              name="name"
              type="text"
              required
              placeholder="Enter GF/BF name"
              value={BFName}
              onChange={(e) => {
                setBFName(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold" htmlFor="username">
              YOUR GRANDMOTHER NAME
            </label>
            <input
              className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
              id="username"
              name="username"
              type="text"
              required
              placeholder="GRANDMOTHER"
              value={GrandName}
              onChange={(e) => {
                setGrandName(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold" htmlFor="email">
              ONE PERSON YOU HATE
            </label>
            <input
              className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
              id="email"
              name="email"
              type="text"
              required
              placeholder="MYSELF"
              value={Hate}
              onChange={(e) => {
                setHate(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold" htmlFor="country">
              SLEEPING HOURS
            </label>
            <select
              className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
              id="country"
              name="country"
              required
              value={SleepHours}
              onChange={(e) => {
                setSleepHours(e.target.value);
              }}
            >
              <option value="" disabled>
                SELECT HOURS
              </option>
              <option value="4 HOURS">4 HOURS</option>
              <option value="5-6 HOURS">5-6 HOURS</option>
              <option value="6-8 HOURS">6-8 HOURS</option>
              <option value="LESS THAN 4 HOURS">LESS THAN 4 HOURS</option>
              <option value="1 HOURS">1 HOUR</option>
              <option value="NO SLEEP">NO SLEEP</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold" htmlFor="occupation">
              YOUR PLANET
            </label>
            <select
              className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
              id="occupation"
              name="occupation"
              required
              value={Planet}
              onChange={(e) => {
                setPlanet(e.target.value);
              }}
            >
              <option value="" disabled>
                Select your planet
              </option>
              <option value="Earth">Earth</option>
              <option value="Mars">Mars</option>
              <option value="Venus">Venus</option>
              <option value="Jupiter">Jupiter</option>
              <option value="Gigass">Gigass (I made this)</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold" htmlFor="relationship-status">
              STUDY HOURS
            </label>
            <select
              className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
              id="relationship-status"
              name="relationshipStatus"
              required
              value={StudyHours}
              onChange={(e) => {
                setStudyHours(e.target.value);
              }}
            >
              <option value="" disabled>
                SELECT
              </option>
              <option value="0.1">0.1 HOURS</option>
              <option value="1 HOUR">1 HOUR</option>
              <option value="LESS THEN 1">LESS THEN 1</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#c9c1b0] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <p className="text-xs tracking-wide text-[#68717a]">
            ご記入ありがとうございます · Thank you
          </p>
          <button
            onClick={formHandler}
            className="min-h-11 border-2 border-[#303a43] bg-[#a64035] px-6 text-sm font-bold tracking-[0.12em] text-[#fffdf7] transition-colors hover:bg-[#84352d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#303a43]"
            type="submit"
          >
            {Loading ? "Loading.." : "SUBMIT FORM"}
          </button>
        </div>
      </form>
    </main>
  );
};

export default Form2;
