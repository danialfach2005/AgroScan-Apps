import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated, ActivityIndicator, Alert, SafeAreaView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

// Pilihan hewan dummy untuk UI
const dummyAnimals = [
  { id: '1', name: 'Kandang A (Ayam)' },
  { id: '2', name: 'Domba Si Putih' },
  { id: '3', name: 'Sapi Bima' },
];

export const CameraScanScreen = ({ navigation }: any) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [isProcessing, setIsProcessing] = useState(false);
  const [detectedWeight, setDetectedWeight] = useState<number | null>(null);
  const [confidence, setConfidence] = useState<number>(0);
  const [flash, setFlash] = useState(false);
  const [] = useState(dummyAnimals[0].id);

  const cameraRef = useRef<any>(null);
  const scanLineAnim = useRef(new Animated.Value(0)).current;

  // Animasi garis scan (shimmer effect)
  React.useEffect(() => {
    if (!detectedWeight && !isProcessing) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanLineAnim, {
            toValue: 200,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(scanLineAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          })
        ])
      ).start();
    } else {
      scanLineAnim.stopAnimation();
    }
  }, [detectedWeight, isProcessing]);

  if (!permission) {
    return <View style={styles.container}><ActivityIndicator size="large" color={Colors.primary} /></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.message}>Kami butuh akses kamera untuk memindai timbangan.</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={requestPermission}>
          <Text style={styles.buttonText}>Beri Akses Kamera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCapture = async () => {
    if (!cameraRef.current) return;
    setIsProcessing(true);
    setDetectedWeight(null);
    
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });
      
      setTimeout(() => {
        const mockWeight = 2.350 + Math.random(); 
        const mockConfidence = 0.75 + (Math.random() * 0.25); // 0.75 - 1.00
        
        setDetectedWeight(parseFloat(mockWeight.toFixed(3)));
        setConfidence(parseFloat(mockConfidence.toFixed(2)));
        setIsProcessing(false);
      }, 2000);
      
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Gagal mengambil gambar.');
      setIsProcessing(false);
    }
  };

  const handleSave = () => {
    Alert.alert('Sukses', `Data berat ${detectedWeight} kg berhasil disimpan ke riwayat!`);
    // Reset state & go back atau stay
    setDetectedWeight(null);
    setConfidence(0);
  };

  const renderConfidenceBar = () => {
    let barColor = Colors.success;
    if (confidence < 0.5) barColor = Colors.error;
    else if (confidence < 0.8) barColor = Colors.warning;

    return (
      <View style={styles.confidenceContainer}>
        <Text style={styles.confidenceText}>Confidence: {(confidence * 100).toFixed(0)}%</Text>
        <View style={styles.confidenceBarBg}>
          <View style={[styles.confidenceBarFill, { width: `${confidence * 100}%`, backgroundColor: barColor }]} />
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {detectedWeight ? (
        // HASIL SCAN UI
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>⚖️ Berat Terdeteksi</Text>
          <Text style={styles.weightText}>{detectedWeight} kg</Text>
          {renderConfidenceBar()}

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => setDetectedWeight(null)}>
              <Text style={styles.secondaryButtonText}>🔄 Scan Ulang</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
              <Text style={styles.buttonText}>✅ Simpan</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        // CAMERA UI
        <CameraView style={styles.camera} ref={cameraRef} enableTorch={flash}>
          {/* Header Bar */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.iconButton}>
              <Text style={styles.iconText}>✕</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setFlash(!flash)} style={styles.iconButton}>
              <Text style={styles.iconText}>{flash ? '💡' : '🔦'}</Text>
            </TouchableOpacity>
          </View>

          {/* Overlay Frame */}
          <View style={styles.overlayContainer}>
            <View style={styles.frame}>
              {/* Sudut Frame */}
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
              
              {/* Garis Scan Berjalan */}
              <Animated.View style={[styles.scanLine, { transform: [{ translateY: scanLineAnim }] }]} />
              
              <Text style={styles.frameText}>Timbangan di sini ⬇️</Text>
            </View>
            <Text style={styles.instructionText}>Arahkan ke angka pada timbangan</Text>
          </View>

          {/* Bottom Bar */}
          <View style={styles.bottomBar}>
            {isProcessing ? (
              <View style={styles.processingContainer}>
                <ActivityIndicator size="large" color={Colors.white} />
                <Text style={styles.processingText}>Mendeteksi angka...</Text>
              </View>
            ) : (
              <TouchableOpacity style={styles.captureButton} onPress={handleCapture}>
                <View style={styles.captureInner} />
              </TouchableOpacity>
            )}
          </View>
        </CameraView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.black },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.white, padding: 20 },
  message: { textAlign: 'center', marginBottom: 20, fontSize: 16, color: Colors.gray800 },
  
  // Camera
  camera: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    marginTop: 40,
  },
  iconButton: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center', alignItems: 'center'
  },
  iconText: { fontSize: 20, color: Colors.white },
  
  // Overlay
  overlayContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  frame: {
    width: width * 0.7,
    height: 200,
    justifyContent: 'center', alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  frameText: { color: 'rgba(255,255,255,0.5)', fontSize: 18, fontWeight: 'bold' },
  scanLine: {
    position: 'absolute',
    top: 0,
    left: 0, right: 0,
    height: 2,
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  },
  corner: {
    position: 'absolute',
    width: 40, height: 40,
    borderColor: Colors.primary,
  },
  topLeft: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 12 },
  topRight: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 12 },
  bottomLeft: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 12 },
  bottomRight: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 12 },
  instructionText: {
    color: Colors.white,
    marginTop: 20,
    fontSize: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10
  },

  // Bottom Bar
  bottomBar: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 20,
  },
  captureButton: {
    width: 80, height: 80,
    borderRadius: 40,
    borderWidth: 5,
    borderColor: Colors.white,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'transparent'
  },
  captureInner: {
    width: 60, height: 60,
    borderRadius: 30,
    backgroundColor: Colors.white,
  },
  processingContainer: { alignItems: 'center' },
  processingText: { color: Colors.white, marginTop: 10, fontSize: 16 },

  // Result UI
  resultContainer: {
    flex: 1,
    backgroundColor: Colors.surfaceCard,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  resultTitle: { fontSize: 20, color: Colors.gray600, marginBottom: 10 },
  weightText: { fontSize: 48, fontWeight: 'bold', color: Colors.primary, marginBottom: 20 },
  
  confidenceContainer: { width: '80%', marginBottom: 40 },
  confidenceText: { fontSize: 14, color: Colors.gray600, marginBottom: 5, textAlign: 'center' },
  confidenceBarBg: { height: 8, backgroundColor: Colors.gray200, borderRadius: 4, overflow: 'hidden' },
  confidenceBarFill: { height: '100%', borderRadius: 4 },

  actionRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  
  // Buttons
  primaryButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 12, paddingVertical: 14, paddingHorizontal: 20,
    alignItems: 'center', marginLeft: 10,
    shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 6,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: Colors.white,
    borderWidth: 1, borderColor: Colors.primary,
    borderRadius: 12, paddingVertical: 14, paddingHorizontal: 20,
    alignItems: 'center', marginRight: 10,
  },
  buttonText: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
  secondaryButtonText: { color: Colors.primary, fontSize: 16, fontWeight: 'bold' }
});
