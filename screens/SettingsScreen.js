import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, Switch, Alert } from 'react-native';
import { styles, colors } from '../styles';

export default function SettingsScreen() {
  const [isFahrenheit, setIsFahrenheit] = useState(false);
  const [highPerformanceMode, setHighPerformanceMode] = useState(true);

  const handleClearHistory = () => {
    Alert.alert(
      "Purge Cache",
      "Are you sure you want to clear cached location metrics?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Purge", style: "destructive", onPress: () => alert("Telemetry cache cleared!") }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.detailHeader}>System Preferences</Text>

        {/*Unit Metrics */}
        <View style={{
          flexDirection: 'row', 
          justifyContent: 'between', 
          alignItems: 'center', 
          backgroundColor: colors.cardDark,
          padding: 16,
          borderRadius: 12,
          marginBottom: 12,
          justifyContent: 'space-between'
        }}>
          <View>
            <Text style={{ color: colors.textPrimary, fontSize: 16, fontWeight: '600' }}>Use Fahrenheit</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Toggle between Metric (°C) and Imperial (°F)</Text>
          </View>
          <Switch 
            value={isFahrenheit} 
            onValueChange={setIsFahrenheit}
            trackColor={{ false: '#334155', true: colors.accent }}
          />
        </View>

        {/*GPS High Performance */}
        <View style={{
          flexDirection: 'row', 
          alignItems: 'center', 
          backgroundColor: colors.cardDark,
          padding: 16,
          borderRadius: 12,
          marginBottom: 24,
          justifyContent: 'space-between'
        }}>
          <View>
            <Text style={{ color: colors.textPrimary, fontSize: 16, fontWeight: '600' }}>High Precision GPS</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Uses hardware sensors instead of cell towers</Text>
          </View>
          <Switch 
            value={highPerformanceMode} 
            onValueChange={setHighPerformanceMode}
            trackColor={{ false: '#334155', true: colors.accent }}
          />
        </View>

        {/*Clear Cache */}
        <TouchableOpacity 
          style={[styles.detailsButton, { borderColor: colors.error, marginTop: 20 }]} 
          onPress={handleClearHistory}
        >
          <Text style={{ color: colors.error, fontWeight: '600' }}>Purge Local Metric Cache</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}