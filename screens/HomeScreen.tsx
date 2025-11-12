import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import * as Animatable from "react-native-animatable";
import { FIREBASE_AUTH } from "../FirebaseConfig";
import { signOut } from "firebase/auth";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const HomeScreen: React.FC = () => {
  const user = FIREBASE_AUTH.currentUser;

  const handleLogout = async () => {
    await signOut(FIREBASE_AUTH);
  };

  return (
    <LinearGradient
      colors={["#0A0F1C", "#0B1C35", "#001F3F"]}
      style={styles.container}
    >
      {/* Efek cahaya latar (animasi rotasi lembut) */}
      <Animatable.View
        animation="rotate"
        iterationCount="infinite"
        duration={12000}
        easing="linear"
        style={styles.circle}
      />

      <Animatable.Text
        animation="fadeInDown"
        duration={1000}
        style={styles.title}
      >
        Selamat Datang 👋
      </Animatable.Text>

      <Animatable.View
        animation="zoomIn"
        delay={300}
        style={styles.profileContainer}
      >
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/9131/9131529.png",
          }}
          style={styles.avatar}
        />
        <Text style={styles.emailText}>{user?.email}</Text>
      </Animatable.View>

      <Animatable.View animation="fadeInUp" delay={500} style={styles.card}>
        <Text style={styles.cardTitle}>Dashboard Pengguna</Text>
        <Text style={styles.cardDesc}>
          Hai {user?.email?.split("@")[0]}! 🎉{"\n"}
          Kamu telah berhasil masuk. Nikmati tampilan dashboard modern dengan
          desain futuristik dan animasi lembut ✨
        </Text>
      </Animatable.View>

      <Animatable.View animation="pulse" delay={1000} iterationCount="infinite">
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>
      </Animatable.View>
    </LinearGradient>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  profileContainer: {
    alignItems: "center",
    marginBottom: 25,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 60,
    marginBottom: 10,
    borderWidth: 3,
    borderColor: "#00aaff",
    shadowColor: "#00aaff",
    shadowOpacity: 0.6,
    shadowRadius: 15,
  },
  emailText: {
    fontSize: 16,
    color: "#ccc",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    width: "90%",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginBottom: 30,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4DA8DA",
    marginBottom: 10,
    textAlign: "center",
  },
  cardDesc: {
    fontSize: 15,
    color: "#e0e0e0",
    lineHeight: 22,
    textAlign: "center",
  },
  logoutButton: {
    backgroundColor: "#e74c3c",
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 12,
    shadowColor: "#ff4d4d",
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  circle: {
    position: "absolute",
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width,
    backgroundColor: "rgba(0, 102, 204, 0.15)",
  },
});
