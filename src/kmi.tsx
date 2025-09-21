import { useState } from "react";

function Kmi() {
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState<number | null>(null);

    const calculate = () => {


        if (!height || !weight) {
            setBmi(null);
            return;
        }

        const heightMeters = parseFloat(height) / 100;
        const result = parseFloat(weight) / (heightMeters * heightMeters);
        setBmi(parseFloat(result.toFixed(1)));
    };

    return (
        <div className="absolute top-0 left-0 w-screen h-screen flex flex-col gap-6 justify-center items-center p-4 bg-gray-50">

            <div className="w-70 max-w-[85%] sm:w-80 md:w-96">
                <label className="block text-gray-800 text-sm font-medium mb-2">
                    Ūgis (cm)<span className="text-slate-800">*</span>
                </label>
                <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-200 transition-all"
                    placeholder="Įveskite savo ūgį"
                />
            </div>


            <div className="w-70 max-w-[85%] sm:w-80 md:w-96">
                <label className="block text-gray-800 text-sm font-medium mb-2">
                    Svoris (kg)<span className="text-slate-800">*</span>
                </label>
                <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-200 transition-all"
                    placeholder="Įveskite savo svorį"
                />
            </div>


            <div className="w-70 max-w-[85%] sm:w-80 md:w-96">
                <button
                    onClick={calculate}
                    className="w-full rounded-md bg-slate-900 text-white px-8 py-3 font-medium shadow hover:bg-slate-600 transition"
                >
                    Skaičiuoti
                </button>
            </div>


            {bmi !== null && (
                <div className="text-center mt-4">
                    <p className="text-lg font-semibold text-gray-800">
                        Jūsų KMI: <span className="text-blue-600">{bmi}</span>
                    </p>


                </div>
            )}
        </div>
    );
}

export default Kmi;
