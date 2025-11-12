import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { FIREBASE_AUTH } from "../FirebaseConfig";
import { StackNavigationProp } from "@react-navigation/stack";
import * as Animatable from "react-native-animatable";
import { LinearGradient } from "expo-linear-gradient";

type Props = {
  navigation: StackNavigationProp<any>;
};

const { width } = Dimensions.get("window");

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert("Peringatan", "Email dan password wajib diisi!");
      return;
    }

    setLoading(true);
    try {
      await createUserWithEmailAndPassword(FIREBASE_AUTH, email, password);
      Alert.alert("Sukses", "Akun berhasil dibuat!");
      navigation.replace("Login");
    } catch (error: any) {
      Alert.alert("Gagal Daftar", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={["#0A0F1C", "#0B1C35", "#001F3F"]}
      style={styles.container}
    >
      {/* Efek cahaya latar */}
      <Animatable.View
        animation="rotate"
        iterationCount="infinite"
        duration={15000}
        easing="linear"
        style={styles.circle}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.formContainer}
      >
        <Animatable.Text
          animation="fadeInDown"
          duration={1000}
          style={styles.title}
        >
          Daftar Akun Baru
        </Animatable.Text>

        <Animatable.View animation="fadeInUp" delay={300}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#ccc"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Kata Sandi"
            placeholderTextColor="#ccc"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handleRegister}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Memproses..." : "Daftar"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("Login")}
            style={{ marginTop: 15 }}
          >
            <Text style={styles.linkText}>Sudah punya akun? Masuk</Text>
          </TouchableOpacity>
        </Animatable.View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  formContainer: {
    width: "100%",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  input: {
    width: width * 0.85,
    height: 50,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: "#fff",
  },
  button: {
    backgroundColor: "#2ecc71", // hijau futuristik
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#2ecc71",
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  linkText: {
    color: "#4DA8DA",
    fontWeight: "bold",
    fontSize: 15,
    textAlign: "center",
  },
  circle: {
    position: "absolute",
    width: width * 1.6,
    height: width * 1.6,
    borderRadius: width,
    backgroundColor: "rgba(0, 102, 204, 0.12)",
    top: -50,
    left: -50,
  },
});
