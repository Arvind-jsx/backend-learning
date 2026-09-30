import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BasicForm = () => {
    const [Name, setName] = useState("");
    const [UserName, setUserName] = useState("");
    const [HName, setHName] = useState("");
    const [Country, setCountry] = useState("");
    const [Occupation, setOccupation] = useState("");
    const [RStaus, setRStaus] = useState("");
    const [Loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const formHandler = (e) => {
        e.preventDefault();
        setLoading(true);
        fetch("http://localhost:5000/form1", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                Name: Name,
                UserName: UserName,
                HName: HName,
                Country: Country,
                Occupation: Occupation,
                RStaus: RStaus,
            }),
        })
            .then((response) => response.json())
            .catch((err) => {
                console.log(err);
            })
            .finally(setLoading(false));
        navigate("/form2");
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#e9e3d4] px-4 py-10 text-[#272c31]">
            <form className="w-full max-w-2xl border-2 border-[#303a43] bg-[#f7f3e9] shadow-[8px_8px_0_#303a43]">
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
                                BASIC DETAILS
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
                            Name
                        </label>
                        <input
                            className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
                            id="name"
                            name="name"
                            type="text"
                            required
                            placeholder="Enter your name"
                            value={Name}
                            onChange={(e) => {
                                setName(e.target.value);
                            }}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold" htmlFor="username">
                            Username
                        </label>
                        <input
                            className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
                            id="username"
                            name="username"
                            type="text"
                            required
                            placeholder="Choose a username"
                            value={UserName}
                            onChange={(e) => {
                                setUserName(e.target.value);
                            }}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold" htmlFor="email">
                            Your Home Name
                        </label>
                        <input
                            className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
                            id="email"
                            name="email"
                            type="text"
                            required
                            placeholder="Lolu"
                            value={HName}
                            onChange={(e) => {
                                setHName(e.target.value);
                            }}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold" htmlFor="country">
                            Country
                        </label>
                        <select
                            className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
                            id="country"
                            name="country"
                            required
                            value={Country}
                            onChange={(e) => {
                                setCountry(e.target.value);
                            }}
                        >
                            <option value="" disabled>
                                Select your country
                            </option>
                            <option value="japan">Japan</option>
                            <option value="united-states">United States</option>
                            <option value="united-kingdom">United Kingdom</option>
                            <option value="canada">Canada</option>
                            <option value="india">India</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold" htmlFor="occupation">
                            Occupation
                        </label>
                        <select
                            className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
                            id="occupation"
                            name="occupation"
                            required
                            value={Occupation}
                            onChange={(e) => {
                                setOccupation(e.target.value);
                            }}
                        >
                            <option value="" disabled>
                                Select your occupation
                            </option>
                            <option value="student">Student</option>
                            <option value="employed">Employed</option>
                            <option value="self-employed">Self-employed</option>
                            <option value="artist">Artist</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold" htmlFor="relationship-status">
                            Relationship status
                        </label>
                        <select
                            className="h-11 border border-[#9b9a8e] bg-[#fffdf7] px-3 text-sm outline-none focus:border-[#a64035]"
                            id="relationship-status"
                            name="relationshipStatus"
                            required
                            value={RStaus}
                            onChange={(e) => {
                                setRStaus(e.target.value);
                            }}
                        >
                            <option value="" disabled>
                                Select your status
                            </option>
                            <option value="single">Single</option>
                            <option value="in-a-relationship">In a relationship</option>
                            <option value="married">Married</option>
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

export default BasicForm;
