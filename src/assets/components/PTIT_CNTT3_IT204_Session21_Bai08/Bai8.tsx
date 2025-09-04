import React from 'react'

export default function Bai8() {
  return (
    <div>
        <div className="flex justify-start items-start font-[sans-serif]">
            <div className="flex gap-[16px]">
                {Array.from({ length: 3 }, (_, i) => ( 
                <div
                    key={i} 
                    className="w-[50px] h-[50px] flex items-center justify-center 
                            bg-[#3b82f6] text-[white] font-[700] 
                            rounded-[12px]"
                >
                    0{i + 1} 
                </div>
                ))}
            </div>
        </div>
        <br />
        <div className="flex justify-end items-end font-[sans-serif]">
            <div className="flex gap-[16px]">
                {Array.from({ length: 3 }, (_, i) => ( 
                <div
                    key={i} 
                    className="w-[50px] h-[50px] flex items-center justify-center 
                            bg-[#3b82f6] text-[white] font-[700] 
                            rounded-[12px]"
                >
                    0{i + 1} 
                </div>
                ))}
            </div>
        </div>
        <br />
        <div className="flex justify-center items-center font-[sans-serif]">
            <div className="flex gap-[16px]">
                {Array.from({ length: 3 }, (_, i) => ( 
                <div
                    key={i} 
                    className="w-[50px] h-[50px] flex items-center justify-center 
                            bg-[#3b82f6] text-[white] font-[700] 
                            rounded-[12px]"
                >
                    0{i + 1} 
                </div>
                ))}
            </div>
        </div>
        <br />
         <div className="flex justify-between items-center font-[sans-serif]">
        {Array.from({ length: 3 }, (_, i) => ( 
          <div
            key={i} 
            className="w-[50px] h-[50px] flex items-center justify-center 
                       bg-[#3b82f6] text-[white] font-[700] 
                       rounded-[12px]"
          >
            0{i + 1} 
          </div>
        ))}
      </div>
      <br />
      <div className="flex justify-around items-center font-[sans-serif]">
        {Array.from({ length: 3 }, (_, i) => ( 
          <div
            key={i} 
            className="w-[50px] h-[50px] flex items-center justify-center 
                       bg-[#3b82f6] text-[white] font-[700] 
                       rounded-[12px]"
          >
            0{i + 1} 
          </div>
        ))}
      </div>
      <br />
      <div className="flex justify-evenly items-center font-[sans-serif]">
        {Array.from({ length: 3 }, (_, i) => ( 
          <div
            key={i} 
            className="w-[50px] h-[50px] flex items-center justify-center 
                       bg-[#3b82f6] text-[white] font-[700] 
                       rounded-[12px]"
          >
            0{i + 1} 
          </div>
        ))}
      </div>
    </div>
  )
}
