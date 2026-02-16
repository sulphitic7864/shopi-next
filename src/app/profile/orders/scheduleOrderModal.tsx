import React, { useState ,useEffect} from "react";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalContent,
  ModalFooter,
} from "@/shared/Model/Model";
import Input from "@/shared/Input/Input";
import Select from "@/shared/Select/Select";
import Button from "@/shared/Button/Button";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Loader from "@/components/Loader";
import API from "@/axios/api";



interface ScheduleOrderModalProps {
  show: boolean;
  hide: (arg?: any) => void;
handleSubmit: () => void;
}

const ScheduleOrderModal: React.FC<ScheduleOrderModalProps> = ({
  show,
  hide,
  handleSubmit,
}) => {
  const [selectedOption, setSelectedOption] = useState("");
  const [selectDay, setSelectDay] = useState("");
  const [selectDate, setSelectDate] = useState<string>("");
  const [showTheCalendar, setShowTheCalendar] = useState(false);
  const [allDate, setAllDate] = useState([]);
  const [availabeSlot, setAvailableSlots] = useState([]);
  const [submit, setSubmit] = useState<any>(null);
    const [loading, setLoading] = useState(true);
  

  // dropdown options
  const generateOptions = [
    { value: "1st", label: "1st" },
    { value: "2nd ", label: "2nd" },
    { value: "3rd", label: "3rd" },
  ];

  const generateDay = [
    { value: "Day", label: "days" },
    { value: "Week ", label: "weeks" },
    { value: "Month", label: "Months" },
  ];

  const generateDate = [
    { value: "mm/", label: "mm/" },
    { value: "dd/ ", label: "dd/" },
    { value: "yyyy/", label: "yyyy/" },
  ];

  // const handleSubmit = () => {
  //   setSubmit({
  //     selectedOption,
  //     selectDay,
  //     selectDate,
  //   });

  //   hide();
  // };

  return (
    <div>
      <Modal open={show} onClose={hide} className="bg-white">
        <ModalHeader className=""></ModalHeader>
        <ModalContent>
          <div>
            {/* First Input with 3 dropdown options */}
            <div className="flex items-center">
              <label className="w-32 text-sm font-medium text-gray-700">
                Generate <br /> This
              </label>
              <Select
                className="bg-neutral-100"
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
              >
                {generateOptions.map((option, index) => (
                  <option key={index} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </div>
            <div className="flex mt-2">
              <label className="w-32 text-sm font-medium ">Order</label>

              <Select
                className="bg-neutral-100 "
                value={selectDay}
                onChange={(e) => setSelectDay(e.target.value)}
              >
                {generateDay.map((day, index) => (
                  <option key={index} value={day.value}>
                    {day.label}
                  </option>
                ))}
              </Select>
            </div>
            {/* <div className="flex items-center mt-2 ">
              <label className="w-32 text-sm font-medium ">
                Select end <br />
                Date
              </label>

              {showTheCalendar && (
                
                  <DatePicker
                    selected={selectDate}
                    includeDates={allDate}
                    inline
                    dateFormat="MM/dd/yyyy"
                    minDate={new Date()}
                    onChange={handleDateChange}
                  />
              )}
             
            </div> */}
            <div className="flex items-center mt-2">
              <label className="w-32 text-sm font-medium ">
                Select end <br /> Date
              </label>
              <Input
                type="date"
                className="border-0 bg-neutral-100"
                value={selectDate || ""}
                onChange={(e) => setSelectDate(e.target.value)}
              />
            </div>
            {/* <Select className="">
                <DatePicker
                  selected={selectDate}
                  includeDates={allDate}
                  inline
                  dateFormat="MM/dd/yyyy"
                  minDate={new Date()}
                  onChange={handleDateChange}
                />
              </Select> */}
          </div>
        </ModalContent>

        <ModalFooter>
          <div className="flex mt-4 items-center mb-5">
            <Button className="px-4 py-2 rounded w-48" onClick={handleSubmit}>
              Submit
            </Button>

            <Button
              className="text-gray-700 px-4 py-2 rounded w-48"
              onClick={() => hide()}
            >
              Close
            </Button>
          </div>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default ScheduleOrderModal;
