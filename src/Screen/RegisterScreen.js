import { useNavigation } from '@react-navigation/native';
import React, { use, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const logo = require('../assests/images/Learningsaintlogo.png');
const { width, height } = Dimensions.get('window');

const RegisterScreen = () => {
  const navigation=useNavigation();
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -500}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <LinearGradient
            colors={['#FF8800', 'rgba(255, 255, 255, 0)']}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
            style={styles.gradient}
          >
            <Image
              source={logo}
              style={styles.logo}
              resizeMode="contain"
            />
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Full Name</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="John Smith"
                  placeholderTextColor="#FF8800"
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Mobile No.</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.countryCode}>+91</Text>
                <TextInput
                  style={styles.input}
                  placeholder="123-432-1234"
                  placeholderTextColor="#FF8800"
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  maxLength={14}
                />
              </View>
            </View>
          </LinearGradient>

          <View style={styles.buttonContainer}>
            <LinearGradient
              colors={['#FFB800', '#FF8800']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.button}
            >
              <TouchableOpacity onPress={()=>navigation.navigate('RegisterPopup')}  style={{ width: '100%', alignItems: 'center' }}>
                <Text style={styles.buttonText}>Register</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  gradient: {
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    minHeight: height * 0.7,
  },

  logo: {
    width: width * 0.45,
    height: height * 0.12,
    marginBottom: 80,
  },
  inputContainer: {
    paddingVertical: 8,
    width: '85%',
    marginTop: 15,
  },
  label: {
    marginBottom: 8,
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'left',
    width: '100%',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  countryCode: {
    marginRight: 10,
    fontSize: 16,
    color: '#000',
    fontWeight: '600',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    paddingVertical: 0,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 30,
    paddingHorizontal: 40,
    width: '85%',
  },
  button: {
    width: '100%',
    borderRadius: 15,
    paddingVertical: 16,
    elevation: 4,
    shadowColor: '#FF8800',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 18,
  },
});