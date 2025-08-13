import { useNavigation } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import {
  TextInput,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  StatusBar,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

// Import local assets
const tickmarkIcon = require('../assests/images/TickMark.png');
const clockIcon = require('../assests/images/Clock.png');

const { width, height } = Dimensions.get('window');

const VerificationScreen = () => {
  const navigation = useNavigation();
  const [otp, setOtp] = useState(['', '', '', '']);
  const otpRefs = useRef([]);

  const handleOtpChange = (index, value) => {
    const newOtp = [...otp];
    
    // If clearing the field (value is empty)
    if (value === '' && newOtp[index] !== '') {
      newOtp[index] = '';
      setOtp(newOtp);
      // Move cursor to previous field
      if (index > 0) {
        otpRefs.current[index - 1]?.focus();
      }
      return;
    }
    
    // If entering a digit
    if (value && /^\d$/.test(value)) {
      newOtp[index] = value;
      setOtp(newOtp);
      
      // Move to next field if not the last one
      if (index < 3) {
        otpRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyPress = (index, e) => {
    // Handle backspace
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '') {
      if (index > 0) {
        otpRefs.current[index - 1]?.focus();
      }
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <StatusBar barStyle="dark-content" backgroundColor="#fff" />
          
          {/* Back Button */}
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="chevron-back" size={24} color="#FF8800" />
          </TouchableOpacity>

          <View style={styles.content}>
            {/* Verification Icon - Just the image */}
            <View style={styles.iconContainer}>
              <Image
                source={tickmarkIcon}
                style={styles.tickmarkImage}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.title}>Verify OTP</Text>
            <Text style={styles.subtitle}>
              Enter the OTP sent to +91 ******333
            </Text>

            {/* OTP Input Fields */}
            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  style={[
                    styles.otpInput,
                    digit && styles.otpInputFilled,
                    index === 3 && digit && styles.otpInputActive
                  ]}
                  keyboardType="numeric"
                  maxLength={1}
                  value={digit}
                  onChangeText={(value) => handleOtpChange(index, value)}
                  onKeyPress={(e) => handleKeyPress(index, e)}
                  ref={(ref) => (otpRefs.current[index] = ref)}
                />
              ))}
            </View>

            {/* Resend OTP Section */}
            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>
                Didn't you receive the OTP?{' '}
                <Text style={styles.resendLink}>Resend OTP</Text>
              </Text>
              <View style={styles.timerContainer}>
                <Image
                  source={clockIcon}
                  style={styles.clockImage}
                  resizeMode="contain"
                />
                <Text style={styles.timerText}>00:45</Text>
              </View>
            </View>

            {/* Verify Button */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={styles.buttonWrapper}
                onPress={() => navigation.navigate('Register')}
              >
                <LinearGradient
                  colors={['#FFB800', '#FF8800']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.button}
                >
                  <Text style={styles.buttonText}>Verify OTP</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default VerificationScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 30,
    left: 20,
    zIndex: 10,
    padding: 10,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: width * 0.08,
    paddingTop: Platform.OS === 'ios' ? 100 : 80,
    paddingBottom: 50,
  },
  iconContainer: {
    marginBottom: height * 0.04,
    alignItems: 'center',
  },
  tickmarkImage: {
    width: 80,
    height: 80,
  },
  title: {
    fontSize: Math.max(24, width * 0.06),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: Math.max(14, width * 0.035),
    color: '#666',
    textAlign: 'center',
    marginBottom: height * 0.05,
    lineHeight: 20,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: height * 0.04,
    paddingHorizontal: width * 0.02,
  },
  otpInput: {
    width: width * 0.15,
    height: width * 0.15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    textAlign: 'center',
    fontSize: Math.max(20, width * 0.05),
    fontWeight: '600',
    color: '#FF8800',
    backgroundColor: '#F8F8F8',
  },
  otpInputFilled: {
    backgroundColor: '#FFF3E0',
    borderColor: '#FFB800',
  },
  otpInputActive: {
    backgroundColor: '#fff',
    borderColor: '#FF8800',
    borderWidth: 2,
  },
  resendContainer: {
    alignItems: 'center',
    marginBottom: height * 0.05,
  },
  resendText: {
    fontSize: Math.max(12, width * 0.03),
    color: '#666',
    textAlign: 'center',
    marginBottom: 10,
  },
  resendLink: {
    color: '#FF8800',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clockImage: {
    width: width * 0.04,
    height: width * 0.04,
    tintColor: '#FF8800',
  },
  timerText: {
    fontSize: Math.max(12, width * 0.03),
    color: '#FF8800',
    fontWeight: '600',
    marginLeft: 5,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: width * 0.02,
  },
  buttonWrapper: {
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#FF8800',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  button: {
    paddingVertical: height * 0.02,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: Math.max(16, width * 0.04),
    fontWeight: '600',
  },
});