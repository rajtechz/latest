import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Platform,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Import local assets
const ArrowIcon = require('../assests/images/Arrow.png');
const PlayIcon = require('../assests/images/Course.png'); // Using existing course icon as placeholder
const SpeakerIcon = require('../assests/images/Home.png'); // Using home icon as placeholder for speaker
const SettingsIcon = require('../assests/images/Setting.png');
const FullscreenIcon = require('../assests/images/Arrow.png'); // Using arrow as fullscreen icon
const ClockIcon = require('../assests/images/Clock.png');

// Get screen dimensions for responsive design
const { width, height } = Dimensions.get('window');

// Responsive scaling factors
const scale = width / 375; // Base width for iPhone 8
const verticalScale = height / 812; // Base height for iPhone 8

// Responsive font sizes
const getFontSize = (size) => size * scale;
const getVerticalSize = (size) => size * verticalScale;

const LessonVideoScreen = ({ navigation }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState('02:00');
  const [totalTime, setTotalTime] = useState('10:00');
  const [progress, setProgress] = useState(0.2); // 20% progress

  const courseData = {
    title: 'Introduction to 3D',
    description: 'In this course you will learn how to build a space to a 3-dimensional product. There are 24 premium learning videos for you.',
    duration: '20 mins',
    isLive: true,
    liveTime: '02:32:45',
  };

  const renderVideoPlayer = () => (
    <View style={styles.videoContainer}>
      <View style={styles.videoPlaceholder}>
        <Image 
          source={require('../assests/images/Course.png')} 
          style={styles.videoThumbnail}
          resizeMode="cover"
        />
        
        {/* Play Button */}
        <TouchableOpacity 
          style={styles.playButton}
          onPress={() => setIsPlaying(!isPlaying)}
        >
          <View style={styles.playIconContainer}>
            <View style={styles.playTriangle} />
          </View>
        </TouchableOpacity>

        {/* Video Controls Top Right */}
        <View style={styles.videoControlsTop}>
          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlIcon}>CC</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlIcon}>📺</Text>
          </TouchableOpacity>
        </View>

        {/* Video Controls Bottom Left */}
        <View style={styles.videoControlsBottomLeft}>
          <Text style={styles.timeText}>{currentTime} / {totalTime}</Text>
          <TouchableOpacity style={styles.speakerButton}>
            <Image source={SpeakerIcon} style={styles.speakerIcon} />
          </TouchableOpacity>
        </View>

        {/* Video Controls Bottom Right */}
        <View style={styles.videoControlsBottomRight}>
          <TouchableOpacity style={styles.controlButton}>
            <Image source={SettingsIcon} style={styles.controlIconImage} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton}>
            <Image source={FullscreenIcon} style={styles.controlIconImage} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
      </View>
    </View>
  );

  const renderCourseInfo = () => (
    <View style={styles.courseInfoContainer}>
      {/* Live Status */}
      <View style={styles.liveStatusContainer}>
        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>Live</Text>
        </View>
        <Text style={styles.liveTimeText}>Live {courseData.liveTime}</Text>
      </View>

      {/* Course Title */}
      <Text style={styles.courseTitle}>{courseData.title}</Text>

      {/* Course Description */}
      <Text style={styles.courseDescription}>{courseData.description}</Text>

      {/* Course Duration */}
      <View style={styles.durationContainer}>
        <Image source={ClockIcon} style={styles.durationIcon} />
        <Text style={styles.durationText}>{courseData.duration}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Image source={ArrowIcon} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{courseData.title}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Video Player */}
        {renderVideoPlayer()}

        {/* Course Info */}
        {renderCourseInfo()}
      </ScrollView>

      {/* Join Now Button */}
      <View style={styles.joinButtonContainer}>
        <TouchableOpacity 
          style={styles.joinButton}
          onPress={() => {
            console.log('Join Now button pressed');
            navigation.navigate('CourseDetail');
          }}
        >
          <LinearGradient
            colors={['#FF6B35', '#FFD93D']}
            style={styles.joinButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.joinButtonText}>Join Now</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: getVerticalSize(20),
    paddingTop: Platform.OS === 'ios' ? getVerticalSize(10) : getVerticalSize(20),
    paddingBottom: getVerticalSize(15),
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: getVerticalSize(8),
  },
  backIcon: {
    width: getFontSize(24),
    height: getFontSize(24),
    resizeMode: 'contain',
  },
  headerTitle: {
    fontSize: getFontSize(18),
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
  },
  placeholder: {
    width: getFontSize(40),
  },
  scrollView: {
    flex: 1,
  },
  videoContainer: {
    width: '100%',
    height: getVerticalSize(250),
    position: 'relative',
  },
  videoPlaceholder: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  videoThumbnail: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -getFontSize(30) }, { translateY: -getFontSize(30) }],
  },
  playIconContainer: {
    width: getFontSize(60),
    height: getFontSize(60),
    borderRadius: getFontSize(30),
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playTriangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: getFontSize(12),
    borderRightWidth: 0,
    borderBottomWidth: getFontSize(8),
    borderTopWidth: getFontSize(8),
    borderLeftColor: '#FFFFFF',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    marginLeft: getFontSize(2),
  },
  videoControlsTop: {
    position: 'absolute',
    top: getVerticalSize(15),
    right: getVerticalSize(15),
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoControlsBottomLeft: {
    position: 'absolute',
    bottom: getVerticalSize(15),
    left: getVerticalSize(15),
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoControlsBottomRight: {
    position: 'absolute',
    bottom: getVerticalSize(15),
    right: getVerticalSize(15),
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    padding: getVerticalSize(8),
    marginLeft: getVerticalSize(10),
  },
  controlIcon: {
    fontSize: getFontSize(14),
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  controlIconImage: {
    width: getFontSize(20),
    height: getFontSize(20),
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: getFontSize(12),
    fontWeight: '500',
    marginRight: getVerticalSize(10),
  },
  speakerButton: {
    padding: getVerticalSize(5),
  },
  speakerIcon: {
    width: getFontSize(16),
    height: getFontSize(16),
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  progressBarContainer: {
    paddingHorizontal: getVerticalSize(20),
    paddingVertical: getVerticalSize(10),
  },
  progressBar: {
    height: getVerticalSize(4),
    backgroundColor: '#E0E0E0',
    borderRadius: getFontSize(2),
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6B35',
    borderRadius: getFontSize(2),
  },
  courseInfoContainer: {
    padding: getVerticalSize(20),
    backgroundColor: '#FFFFFF',
  },
  liveStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: getVerticalSize(15),
  },
  liveBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: getVerticalSize(12),
    paddingVertical: getVerticalSize(6),
    borderRadius: getFontSize(16),
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: getFontSize(12),
    fontWeight: 'bold',
  },
  liveTimeText: {
    color: '#FF6B35',
    fontSize: getFontSize(14),
    fontWeight: '600',
  },
  courseTitle: {
    fontSize: getFontSize(24),
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: getVerticalSize(10),
  },
  courseDescription: {
    fontSize: getFontSize(16),
    color: '#666666',
    lineHeight: getFontSize(24),
    marginBottom: getVerticalSize(15),
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationIcon: {
    width: getFontSize(16),
    height: getFontSize(16),
    marginRight: getVerticalSize(8),
    resizeMode: 'contain',
  },
  durationText: {
    fontSize: getFontSize(14),
    color: '#666666',
  },
  joinButtonContainer: {
    padding: getVerticalSize(20),
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  joinButton: {
    borderRadius: getFontSize(25),
    overflow: 'hidden',
  },
  joinButtonGradient: {
    paddingVertical: getVerticalSize(16),
    alignItems: 'center',
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontSize: getFontSize(18),
    fontWeight: 'bold',
  },
});

export default LessonVideoScreen;