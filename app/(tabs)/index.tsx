import { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import axios from "axios";

export default function HomeScreen() {
  const [ipos, setIpos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

const myip="http://192.168.1.68:5000"


  const fetchIPOs = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${myip}/api/ipos`);
      setIpos(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIPOs();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a", padding: 16, paddingTop: 50 }}>
      
      {/* HEADER */}
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "white" }}>
        📢 IPO Alert Nepal
      </Text>

      <Text style={{ color: "#94a3b8", marginBottom: 15 }}>
        Live IPO updates from CDSC
      </Text>

      {/* REFRESH BUTTON */}
      <TouchableOpacity
        onPress={fetchIPOs}
        style={{
          backgroundColor: "#2563eb",
          padding: 12,
          borderRadius: 10,
          marginBottom: 15,
          alignItems: "center"
        }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>
          Refresh IPOs
        </Text>
      </TouchableOpacity>

      {/* LOADING */}
      {loading && (
        <ActivityIndicator size="large" color="#60a5fa" style={{ marginTop: 20 }} />
      )}

      {/* LIST */}
      <FlatList
        data={ipos}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => {
          const isOpen = new Date(item.openDate) <= new Date();

          return (
            <View
              style={{
                backgroundColor: "#1e293b",
                padding: 15,
                borderRadius: 15,
                marginBottom: 12
              }}
            >
              {/* COMPANY NAME */}
              <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
                {item.company}
              </Text>

              {/* STATUS BADGE */}
              <View
                style={{
                  marginTop: 8,
                  alignSelf: "flex-start",
                  backgroundColor: isOpen ? "#16a34a" : "#dc2626",
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 20
                }}
              >
                <Text style={{ color: "white", fontSize: 12 }}>
                  {isOpen ? "OPEN" : "CLOSED"}
                </Text>
              </View>

              {/* DATES */}
              <Text style={{ color: "#cbd5e1", marginTop: 10 }}>
                📅 Open: {item.openDate}
              </Text>
              <Text style={{ color: "#cbd5e1" }}>
                📅 Close: {item.closeDate}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}