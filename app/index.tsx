import { Redirect } from "expo-router";
import { useSelector } from "react-redux";
import { RootState } from "./store/store";

export default function Index() {
  const user = useSelector((state: RootState) => state.auth.user);

  if (user) {
    return <Redirect href="/home" />;
  }

  return <Redirect href="/login" />;
}
