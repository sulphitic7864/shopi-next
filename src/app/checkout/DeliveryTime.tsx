import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/shared/Card";
import { BsClock, BsPlusCircle, BsDashCircle } from "react-icons/bs";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface TimeSlot {
  en: string;
  ar: string;
}

interface DeliveryDay {
  days: string;
  time: TimeSlot[];
  max_order_count: number;
}

interface DeliveryTimeProps {
  time: DeliveryDay[];
  onSelectTime: (selectedDay: DeliveryDay | null, selectedSlot: TimeSlot | null) => void;
}

const DeliveryTime: React.FC<DeliveryTimeProps> = ({ time, onSelectTime }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  const [availableTimeSlots, setAvailableTimeSlots] = useState<TimeSlot[]>([]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(null);

  useEffect(() => {
    if (time && time.length > 0) {
      const parsedDates = time.map((day) => new Date(day.days));
      setAvailableDates(parsedDates);
    }

    if (time && time.length > 0 && selectedDate) {
      const day = time.find(
        (d) => new Date(d.days).toDateString() === selectedDate.toDateString()
      );
      setAvailableTimeSlots(day ? day.time : []);
    }
  }, [time]);

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    const day = time.find(
      (d) => new Date(d.days).toDateString() === date.toDateString()
    );
    setAvailableTimeSlots(day ? day.time : []);
    setSelectedTimeSlot(null);
    setShowCalendar(false);
    onSelectTime(day || null, null);
  };

  const handleTimeSlotClick = (slot: TimeSlot) => {
    setSelectedTimeSlot(slot);
    const selectedDay = time.find(
      (d) => new Date(d.days).toDateString() === selectedDate?.toDateString()
    );
    onSelectTime(selectedDay || null, slot);
  };

  return (
    <Card className="dark:border rounded-lg py-5 bg-[hsl(var(--background))]">
      <CardContent className="space-y-4">
        <div className="flex gap-3 items-center justify-between">
          <div className="flex gap-3 items-center">
            <BsClock className="h-5 w-5 font-bold text-neutral-500" />
            <p className="font-medium text-neutral-500 text-lg">Delivery Time</p>
          </div>
          {showCalendar ? (
            <BsDashCircle
              className="h-6 w-6 text-primary cursor-pointer"
              onClick={() => setShowCalendar(false)}
            />
          ) : (
            <BsPlusCircle
              className="h-6 w-6 text-primary cursor-pointer"
              onClick={() => setShowCalendar(true)}
            />
          )}
        </div>

        {/* Calendar (Full width) */}
        {showCalendar && (
          <div className="w-full">
            <DatePicker
              selected={selectedDate}
              onChange={handleDateChange}
              includeDates={availableDates}
              inline
              minDate={new Date()}
              className="w-full"
            />
          </div>
        )}

        {selectedDate && (
          <div className="mt-4">
            <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
              Selected Date: {selectedDate.toDateString()}
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {availableTimeSlots.length > 0 ? (
                availableTimeSlots.map((slot, index) => (
                  <span
                    key={index}
                    onClick={() => handleTimeSlotClick(slot)}
                    className={`px-3 py-2 text-sm font-medium rounded-md border-2 cursor-pointer transition-colors
                      ${
                        selectedTimeSlot?.en === slot?.en
                          ? "bg-secondary text-white border-secondary"
                          : "bg-gray-100 dark:bg-gray-800 text-neutral-500 border-gray-200 dark:border-gray-700"
                      }`}
                  >
                    {slot?.en}
                  </span>
                ))
              ) : (
                <p className="text-sm text-neutral-400">No time slots available</p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DeliveryTime;
