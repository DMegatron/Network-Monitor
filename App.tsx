/**
 * Network Monitor Mobile App
 * Monitors internet connectivity and quality
 * @format
 */

import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  Alert,
} from 'react-native';
import NetInfo from '@react-native-community/netinfo';

interface NetworkMetrics {
  isConnected: boolean;
  connectionType: string;
  pingTime: number | null;
  quality: string;
  timestamp: string;
}

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [networkMetrics, setNetworkMetrics] = useState<NetworkMetrics>({
    isConnected: false,
    connectionType: 'unknown',
    pingTime: null,
    quality: 'UNKNOWN',
    timestamp: '',
  });

  const formatTimestamp = (): string => {
    const now = new Date();
    const date = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    const time = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    return `${date} || ${time.toLowerCase()}`;
  };

  const measurePing = async (): Promise<number | null> => {
    try {
      const startTime = Date.now();
      const response = await fetch('https://www.google.com', {
        method: 'HEAD',
      });
      if (response.ok) {
        const endTime = Date.now();
        return endTime - startTime;
      }
      return null;
    } catch (error) {
      return null;
    }
  };

  const getQualityRating = (pingTime: number | null): string => {
    if (pingTime === null) return 'POOR';
    if (pingTime < 50) return 'EXCELLENT';
    if (pingTime < 100) return 'GOOD';
    if (pingTime < 200) return 'FAIR';
    return 'POOR';
  };

  const checkNetwork = async () => {
    try {
      const netInfoState = await NetInfo.fetch();
      const pingTime = netInfoState.isConnected ? await measurePing() : null;
      const quality = netInfoState.isConnected 
        ? getQualityRating(pingTime) 
        : 'DISCONNECTED';

      setNetworkMetrics({
        isConnected: netInfoState.isConnected || false,
        connectionType: netInfoState.type || 'unknown',
        pingTime,
        quality,
        timestamp: formatTimestamp(),
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to check network status');
    }
  };

  useEffect(() => {
    // Initial check
    checkNetwork();

    // Set up interval to check every 5 seconds
    const interval = setInterval(checkNetwork, 5000);

    // Set up NetInfo listener for real-time updates
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected !== networkMetrics.isConnected) {
        checkNetwork();
      }
    });

    return () => {
      clearInterval(interval);
      unsubscribe();
    };
  }, []);

  const getStatusColor = () => {
    if (!networkMetrics.isConnected) return '#FF4444';
    switch (networkMetrics.quality) {
      case 'EXCELLENT': return '#00AA00';
      case 'GOOD': return '#66BB00';
      case 'FAIR': return '#FF8800';
      case 'POOR': return '#FF4444';
      default: return '#888888';
    }
  };

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
  };

  return (
    <SafeAreaView style={[styles.container, backgroundStyle]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={backgroundStyle}>
        <View style={styles.header}>
          <Text style={[styles.title, {color: isDarkMode ? '#fff' : '#000'}]}>
            Network Monitor
          </Text>
          <Text style={[styles.subtitle, {color: isDarkMode ? '#ccc' : '#666'}]}>
            Real-time connectivity monitoring
          </Text>
        </View>

        <View style={styles.metricsContainer}>
          {/* Connection Status Card */}
          <View style={[styles.card, {backgroundColor: isDarkMode ? '#2a2a2a' : '#fff'}]}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, {backgroundColor: getStatusColor()}]} />
              <Text style={[styles.cardTitle, {color: isDarkMode ? '#fff' : '#000'}]}>
                Connection Status
              </Text>
            </View>
            <Text style={[styles.statusText, {color: getStatusColor()}]}>
              {networkMetrics.isConnected ? 'CONNECTED' : 'DISCONNECTED'}
            </Text>
            <Text style={[styles.connectionType, {color: isDarkMode ? '#ccc' : '#666'}]}>
              Type: {networkMetrics.connectionType.toUpperCase()}
            </Text>
          </View>

          {/* Network Quality Card */}
          <View style={[styles.card, {backgroundColor: isDarkMode ? '#2a2a2a' : '#fff'}]}>
            <Text style={[styles.cardTitle, {color: isDarkMode ? '#fff' : '#000'}]}>
              Network Quality
            </Text>
            <Text style={[styles.qualityText, {color: getStatusColor()}]}>
              {networkMetrics.quality}
            </Text>
            {networkMetrics.pingTime && (
              <Text style={[styles.pingText, {color: isDarkMode ? '#ccc' : '#666'}]}>
                Response Time: {networkMetrics.pingTime}ms
              </Text>
            )}
          </View>

          {/* Timestamp Card */}
          <View style={[styles.card, {backgroundColor: isDarkMode ? '#2a2a2a' : '#fff'}]}>
            <Text style={[styles.cardTitle, {color: isDarkMode ? '#fff' : '#000'}]}>
              Last Updated
            </Text>
            <Text style={[styles.timestampText, {color: isDarkMode ? '#ccc' : '#666'}]}>
              {networkMetrics.timestamp}
            </Text>
          </View>

          {/* Quality Scale Reference */}
          <View style={[styles.card, {backgroundColor: isDarkMode ? '#2a2a2a' : '#fff'}]}>
            <Text style={[styles.cardTitle, {color: isDarkMode ? '#fff' : '#000'}]}>
              Quality Scale
            </Text>
            <View style={styles.scaleContainer}>
              <Text style={[styles.scaleItem, {color: '#00AA00'}]}>EXCELLENT: &lt; 50ms</Text>
              <Text style={[styles.scaleItem, {color: '#66BB00'}]}>GOOD: 50-100ms</Text>
              <Text style={[styles.scaleItem, {color: '#FF8800'}]}>FAIR: 100-200ms</Text>
              <Text style={[styles.scaleItem, {color: '#FF4444'}]}>POOR: &gt; 200ms</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  metricsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  statusText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  connectionType: {
    fontSize: 14,
  },
  qualityText: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  pingText: {
    fontSize: 16,
    textAlign: 'center',
  },
  timestampText: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily: 'monospace',
  },
  scaleContainer: {
    marginTop: 10,
  },
  scaleItem: {
    fontSize: 14,
    marginBottom: 4,
    fontWeight: '500',
  },
});

export default App;
