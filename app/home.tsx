import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "expo-router";
import { logout } from "./slices/authSlice";
import { persistor, RootState } from "./store/store";

const Home = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();

  const handleLogout = async () => {
    dispatch(logout());
    await persistor.purge();
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {user
          ? `Welcome ${user.name} \n (${user.email})`
          : "You are not logged in"}
      </Text>

      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
});

export default Home;
