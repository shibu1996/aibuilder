"use client";
import React, { useState } from "react";

export const template = {
  title: "Calendar"
};

export default function Calendar({
  title = template.title,
  __studio,
  __nodeId
}: {
  title?: string;
  __studio?: any;
  __nodeId?: string;
}) {
  const isSelected = __studio?.selectedId === __nodeId;
  const save = (k: string, v: string) => {
    if (__studio?.updateNodeProps && __nodeId)
      __studio.updateNodeProps(__nodeId, { [k]: v });
  };

  const today = new Date();
  const [currentDate, setCurrentDate] = useState(today);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const isToday = (day: number) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  return (
    <section className="calendar-section">
      <div className="container mx-auto px-4">
        <h2
          contentEditable={isSelected}
          suppressContentEditableWarning
          onBlur={(e) => save("title", e.currentTarget.innerText)}
          className="text-2xl font-bold mb-6 calendar-title"
        >
          {title}
        </h2>

        <div className="calendar-container">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={prevMonth}
              className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200"
            >
              ◀
            </button>
            <h3 className="text-lg font-semibold">
              {currentDate.toLocaleString("default", { month: "long" })}{" "}
              {year}
            </h3>
            <button
              onClick={nextMonth}
              className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200"
            >
              ▶
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 text-center font-semibold mb-2">
            {daysOfWeek.map((d) => (
              <div key={d} className="py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 text-center">
            {Array(firstDayIndex)
              .fill(null)
              .map((_, i) => (
                <div key={`e-${i}`} className="py-2"></div>
              ))}

            {Array(daysInMonth)
              .fill(null)
              .map((_, day) => {
                const date = day + 1;
                return (
                  <div
                    key={date}
                    className={`py-2 cursor-pointer rounded ${
                      isToday(date)
                        ? "bg-blue-600 text-white font-bold"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {date}
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}
