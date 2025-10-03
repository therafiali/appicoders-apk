import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Pressable,
} from "react-native";
import { useDispatch } from "react-redux";
import { useRouter } from "expo-router";
import { login } from "./slices/authSlice";

const TEST_ACCOUNT = {
  email: "test@example.com",
  password: "123456",
  name: "Test User",
};

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogin = () => {
    if (email === TEST_ACCOUNT.email && password === TEST_ACCOUNT.password) {
      dispatch(login({ email: TEST_ACCOUNT.email, name: TEST_ACCOUNT.name }));
      router.replace("/home");
    } else {
      alert("Invalid credentials. Please use the test account.");
    }
  };

  const fillTestAccount = () => {
    setEmail(TEST_ACCOUNT.email);
    setPassword(TEST_ACCOUNT.password);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.container}>
          <Text style={styles.title}>Login</Text>

          {/* Show test account detail */}
          <Pressable style={styles.testAccountBox} onPress={fillTestAccount}>
            <Text style={{ fontWeight: "bold" }}>Tap to use Test Account</Text>
            <Text>Email: {TEST_ACCOUNT.email}</Text>
            <Text>Password: {TEST_ACCOUNT.password}</Text>
          </Pressable>

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <Button title="Login" onPress={handleLogin} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  testAccountBox: {
    borderWidth: 1,
    borderColor: "#888",
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    backgroundColor: "#f5f5f5",
  },
});
