import { Stack } from "expo-router";
import "react-native-reanimated";
import { Provider, useSelector } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { ActivityIndicator, View } from "react-native";
import { persistor, store } from "./store/store";
import { RootState } from "./store/store";

// A small wrapper so we can use Redux state inside PersistGate
const Navigation = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen name="home" />
      ) : (
        <Stack.Screen name="login" />
      )}
    </Stack>
  );
};

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate
        loading={
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <ActivityIndicator />
          </View>
        }
        persistor={persistor}
      >
        <Navigation />
      </PersistGate>
    </Provider>
  );
}
