import React from 'react';

const Equipments = () => {
    const equipmentData = [
        { no: 1, item: "HEAVY EXCAVATOR 210/220", qty: 20 },
        { no: 2, item: "BACKHOE LOADER", qty: 25 },
        { no: 3, item: "TRANSIT MIXERS 7 & 8 CUM.", qty: 135 },
        { no: 4, item: "BATCHING PLANT 45 & 60 CUM./HR.", qty: 15 },
        { no: 5, item: "TIPPER/DUMPER", qty: 65 },
        { no: 6, item: "SELF LOADING MIXTURE (SCHWING STETTER)", qty: 23 },
        { no: 7, item: "VIBRETOR ROLLER 40 TONS CAPACITY", qty: 7 },
        { no: 8, item: "VIBRETOR ROLLER 10 TONS CAPACITY", qty: 3 },
        { no: 9, item: "CONCRETE BOOM PUMP 45CUM./ HR.", qty: 2 },
        { no: 10, item: "D.G. SETS (25KV-160KV)", qty: 35 },
        { no: 11, item: "DTH (COMPRESSOR DRILLING)", qty: 2 },
        { no: 12, item: "TRACTOR (50 H.P.) WITH WATER TANKER", qty: 27 },
        { no: 13, item: "WATER TANKER [ 24000 LTR - 5000 LTR ]", qty: 8 },
        { no: 14, item: "LONG TRAILER", qty: 7 },
        { no: 15, item: "TESTING LAB SET", qty: 7 },
        { no: 16, item: "GRADER", qty: 2 },
        { no: 17, item: "LOADER", qty: 7 },
    ];

    return (
        <div id="equipments" className="py-16 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#56B444] mb-12 text-center">
                    Equipments & Machinery
                </h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
                        <thead className="bg-[#007FBE] text-white">
                            <tr>
                                <th className="py-3 px-6 text-left">S. NO.</th>
                                <th className="py-3 px-6 text-left">ITEMS</th>
                                <th className="py-3 px-6 text-left">QTY.</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {equipmentData.map((eq) => (
                                <tr key={eq.no} className="border-b hover:bg-gray-100">
                                    <td className="py-3 px-6">{eq.no}</td>
                                    <td className="py-3 px-6">{eq.item}</td>
                                    <td className="py-3 px-6">{eq.qty}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Equipments;
