"use client";

import { Menu, Transition } from "@headlessui/react";
import { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/rootReducer";
import {
  setLanguage,
  loadLanguageFromStorage,
} from "@/redux/features/languageSlice";

const languages = ["English", "Arabic"];

const Language = () => {
  const dispatch = useDispatch();
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dir =
        selectedLanguage === "Arabic" ? "rtl" : "ltr";
    }
  }, [selectedLanguage]);

  useEffect(() => {
    dispatch(loadLanguageFromStorage());
  }, [dispatch]);

  return (
    <div className="font-medium">
      <Menu as="div" className="relative inline-block">
        <Menu.Button className="flex items-center gap-1">
          <span className="bg-white dark:bg-neutral-400 text-primary rounded-lg px-5 py-1">
            {selectedLanguage}
          </span>
        </Menu.Button>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="divide-gray-100 absolute right-0 mt-2 w-40 origin-top-right divide-y rounded-md bg-primary/90 shadow-lg ring-1 ring-black/5 focus:outline-none">
            <div className="flex flex-col">
              {languages.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    dispatch(setLanguage(item as "English" | "Arabic"))
                  }
                  className="w-full px-3 py-1 text-left text-white focus:outline-none"
                >
                  {item}
                </button>
              ))}
            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  );
};

export default Language;
