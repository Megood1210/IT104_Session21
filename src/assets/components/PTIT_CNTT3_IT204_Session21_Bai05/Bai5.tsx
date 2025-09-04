import React from 'react'

export default function Bai5() {
  return (
    <div className="flex justify-center items-center p-[40px] bg-[#d7f2fe] w-[300px] ml-[550px] font-[sans-serif] rounded-[8px] h-[140px]">
      {/* Relative parent */}
      <div className="relative w-[300px] h-[140px] bg-[#b7e8fd] border border-[#90d5f9] rounded-[8px] p-[8px]">
        <p className="text-[#0384b6] font-[500] ml-[50px]">Relative parent</p>

        {/* Absolute child */}
        <div className="absolute bottom-[8px] left-[8px] bg-[#0ea5e9] text-[#ffffff] font-[700] px-[12px] py-[6px] rounded-[8px] shadow-[0_2px_6px_rgba(0,0,0,0.2)] h-[30px] pt-[20px]">
          Absolute child
        </div>
      </div>
    </div>
  )
}
