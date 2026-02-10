import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import { TextInput, Button, Title, Card, Text, HelperText } from 'react-native-paper';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { db } from '../../firebaseConfig';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export default function PaymentScreen({ route }) {
  const navigation = useNavigation();
  // BookingScreen'den gelen randevu verilerini alıyoruz
  const { appointmentData } = route.params; 

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePaymentAndBooking = async () => {
    // 1. Basit Doğrulama (Mock Payment Validation)
    if (cardNumber.length < 16 || expiry === '' || cvc === '') {
      Alert.alert("Hata", "Lütfen geçerli kart bilgileri girin (Simülasyon)");
      return;
    }

    setLoading(true);

    // 2. ÇAKIŞMA KONTROLÜ VE KAYIT (Concurrency Control)
    try {
      const docRef = doc(db, "appointments", appointmentData.id);
      const docSnap = await getDoc(docRef);

      // Eğer biz kart bilgilerini girerken başkası o saati kaptıysa:
      if (docSnap.exists()) {
        Alert.alert("Üzgünüz", "Ödeme sırasında bu saat başkası tarafından alındı!");
        navigation.goBack(); // Geri dön
        return;
      }

      // Sorun yoksa veritabanına kaydet
      await setDoc(docRef, appointmentData);

      Alert.alert("Ödeme Başarılı", "Randevunuz onaylandı!", [
        { 
          text: "Tamam", 
          onPress: () => {
            // Ana sayfaya dön ve geçmişi temizle
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: 'Main' }],
              })
            );
          }
        }
      ]);

    } catch (error) {
      Alert.alert("Hata", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card style={styles.summaryCard}>
        <Card.Content>
          <Title>Ödeme Özeti</Title>
          <Text>Hizmet: {appointmentData.serviceName}</Text>
          <Text>Tarih: {appointmentData.date} / {appointmentData.time}</Text>
          <Title style={{ marginTop: 10, color: 'green' }}>Tutar: {appointmentData.price} TL</Title>
        </Card.Content>
      </Card>

      <Title style={styles.title}>Kart Bilgileri</Title>
      
      <TextInput
        label="Kart Numarası (16 Hane)"
        value={cardNumber}
        onChangeText={(text) => setCardNumber(text.replace(/[^0-9]/g, '').slice(0, 16))}
        style={styles.input}
        mode="outlined"
        keyboardType="numeric"
      />
      
      <View style={styles.row}>
        <TextInput
          label="SKT (AA/YY)"
          value={expiry}
          onChangeText={setExpiry}
          style={[styles.input, styles.halfInput]}
          mode="outlined"
        />
        <TextInput
          label="CVC"
          value={cvc}
          onChangeText={(text) => setCvc(text.replace(/[^0-9]/g, '').slice(0, 3))}
          style={[styles.input, styles.halfInput]}
          mode="outlined"
          keyboardType="numeric"
          secureTextEntry
        />
      </View>

      <Button 
        mode="contained" 
        onPress={handlePaymentAndBooking} 
        loading={loading}
        style={styles.payButton}
        icon="credit-card"
      >
        Öde ve Onayla
      </Button>
      
      <HelperText type="info" style={{textAlign:'center'}}>
        Bu bir simülasyondur. Gerçek para çekilmez.
      </HelperText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#fff' },
  summaryCard: { marginBottom: 20, backgroundColor: '#f0f4c3' },
  title: { marginBottom: 15, fontSize: 18, fontWeight: 'bold' },
  input: { marginBottom: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  halfInput: { width: '48%' },
  payButton: { marginTop: 10, padding: 5, backgroundColor: '#2ecc71' }
});