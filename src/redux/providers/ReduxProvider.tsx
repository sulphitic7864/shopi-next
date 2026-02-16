"use client";

import { Provider } from "react-redux";
import { store } from "../store";
import { useEffect } from "react";
import { updateCompanySetting } from "../features/authSlice";

export default function ReduxProvider({
  children,
  serverCompanySetting,
}: {
  children: React.ReactNode;
  serverCompanySetting?: any;
}) {

  useEffect(() => {
    if (serverCompanySetting) {
      store.dispatch(updateCompanySetting(serverCompanySetting));
    }
  }, [serverCompanySetting]);

  return <Provider store={store}>{children}</Provider>;
}
