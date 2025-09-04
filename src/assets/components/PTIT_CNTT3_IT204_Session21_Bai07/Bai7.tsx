import React from 'react'

export default function Bai7() {
  return (
    <div className="flex justify-center items-center font-[sans-serif]">
      <div className="grid grid-cols-[repeat(3,auto)] gap-[16px]">
        {Array.from({ length: 9 }, (_, i) => ( // duyệt 9 ô.
          <div
            key={i} // Render array
            className="w-[200px] h-[80px] flex items-center justify-center 
                       bg-[rgb(217,70,239)] text-[white] font-[700] 
                       rounded-[12px] shadow-[0_4px_6px_rgba(0,0,0,0.1)]"
          >
            0{i + 1}  {/* Hiển thị số thứ tự từ 01 đến 09 */}
          </div>
        ))}
      </div>
    </div>
  )
}
