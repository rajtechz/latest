import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Platform,
  StatusBar,
  SafeAreaView,
} from 'react-native';
// import { WebView } from 'react-native-webview';

// Import local assets
const ArrowIcon = require('../assests/images/Arrow.png');
const PlayIcon = require('../assests/images/Course.png'); // Using existing course icon as placeholder
const GlobeIcon = require('../assests/images/Home.png'); // Using home icon as placeholder for globe
const StarIcon = require('../assests/images/like.png'); // Using like icon as placeholder for star
const ClockIcon = require('../assests/images/Clock.png');
const CheckIcon = require('../assests/images/TickMark.png');
const DownloadIcon = require('../assests/images/Arrow.png'); // Using arrow as download icon

// Get screen dimensions for responsive design
const { width, height } = Dimensions.get('window');

// Responsive scaling factors
const scale = width / 375; // Base width for iPhone 8
const verticalScale = height / 812; // Base height for iPhone 8

// Responsive font sizes
const getFontSize = (size) => size * scale;
const getVerticalSize = (size) => size * verticalScale;

const CourseDetailScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('lessons');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState('02:00');
  const [totalTime, setTotalTime] = useState('10:00');
  const webViewRef = useRef(null);

  // YouTube video ID (replace with your actual video ID)
  const youtubeVideoId = 'dQw4w9WgXcQ'; // Example video ID

  // Mock course data
  const courseData = {
    title: '3D Design Basic',
    description: 'In this course you will learn how to build a space to a 3-dimensional product. There are 24 premium learning videos for you.',
    duration: '6h 30min',
    lessons: 24,
    enrollments: '4.569',
    rating: '4.9',
    price: '₹1.00',
    isBestSeller: true,
    isLive: true,
    liveTime: '02:32:45',
  };

  // Mock lessons data
  const lessons = [
    {
      id: 1,
      title: 'Introduction to 3D',
      duration: '20 mins',
      thumbnail: require('../assests/images/Course.png'),
      isCompleted: true,
    },
    {
      id: 2,
      title: 'Basic 3D Modeling',
      duration: '25 mins',
      thumbnail: require('../assests/images/Course.png'),
      isCompleted: false,
    },
    {
      id: 3,
      title: 'Advanced Techniques',
      duration: '30 mins',
      thumbnail: require('../assests/images/Course.png'),
      isCompleted: false,
    },
  ];

  // Mock downloads data
  const downloads = [
    {
      id: 1,
      title: 'Download Course Completed',
      subtitle: 'Certificate',
      icon: DownloadIcon,
    },
    {
      id: 2,
      title: 'Download Internship Letter',
      subtitle: 'Certificate',
      icon: DownloadIcon,
    },
  ];

  const renderVideoPlayer = () => (
    <View style={styles.videoContainer}>
      {!isPlaying ? (
        <View style={styles.videoPlaceholder}>
          <Image 
            source={require('../assests/images/Course.png')} 
            style={styles.videoThumbnail}
            resizeMode="cover"
          />
          <TouchableOpacity 
            style={styles.playButton}
            onPress={() => setIsPlaying(true)}
          >
            <View style={styles.playIconContainer}>
              <View style={styles.playTriangle} />
            </View>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.webView}>
          <Text style={{ color: '#FFFFFF', textAlign: 'center', marginTop: 50 }}>
            Video Player - YouTube Integration
          </Text>
          <Text style={{ color: '#FFFFFF', textAlign: 'center', marginTop: 10 }}>
            (WebView will be enabled after installing react-native-webview)
          </Text>
        </View>
      )}
      
      {/* Video Controls */}
      <View style={styles.videoControls}>
        <View style={styles.videoControlsLeft}>
          <Text style={styles.timeText}>{currentTime} / {totalTime}</Text>
          <TouchableOpacity style={styles.speakerButton}>
            <Text style={styles.controlIcon}>🔊</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.videoControlsRight}>
          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlIcon}>⚙️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlIcon}>⛶</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Video Controls Top Right */}
      <View style={styles.videoControlsTop}>
        <TouchableOpacity style={styles.controlButton}>
          <Text style={styles.controlIcon}>CC</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton}>
          <Text style={styles.controlIcon}>📺</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderCourseInfo = () => (
    <View style={styles.courseInfoContainer}>
      <View style={styles.engagementMetrics}>
        <View style={styles.metricItem}>
          <Image source={GlobeIcon} style={styles.metricIcon} />
          <Text style={styles.metricText}>{courseData.enrollments}</Text>
        </View>
        <View style={styles.metricItem}>
          <Image source={StarIcon} style={styles.metricIcon} />
          <Text style={styles.metricText}>{courseData.rating}</Text>
        </View>
        {courseData.isBestSeller && (
          <View style={styles.bestSellerBadge}>
            <Text style={styles.bestSellerText}>Best Seller</Text>
          </View>
        )}
        {courseData.isLive && (
          <View style={styles.liveBadge}>
            <Text style={styles.liveText}>Live {courseData.liveTime}</Text>
          </View>
        )}
      </View>

      <Text style={styles.courseTitle}>{courseData.title}</Text>
      <Text style={styles.courseDescription}>{courseData.description}</Text>
      
      <View style={styles.courseStats}>
        <View style={styles.statItem}>
          <Image source={ClockIcon} style={styles.statIcon} />
          <Text style={styles.statText}>{courseData.duration}</Text>
        </View>
        <View style={styles.separator} />
        <Text style={styles.lessonsText}>{courseData.lessons} lessons</Text>
      </View>
    </View>
  );

  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      <TouchableOpacity 
        style={[styles.tab, activeTab === 'lessons' && styles.activeTab]}
        onPress={() => setActiveTab('lessons')}
      >
        <Text style={[styles.tabText, activeTab === 'lessons' && styles.activeTabText]}>
          Lessons
        </Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[styles.tab, activeTab === 'downloads' && styles.activeTab]}
        onPress={() => setActiveTab('downloads')}
      >
        <Text style={[styles.tabText, activeTab === 'downloads' && styles.activeTabText]}>
          Downloads
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderLessons = () => (
    <View style={styles.lessonsContainer}>
      {lessons.map((lesson) => (
        <TouchableOpacity 
          key={lesson.id} 
          style={styles.lessonItem}
          onPress={() => {
            console.log('Lesson clicked:', lesson.title);
            navigation.navigate('LessonVideo');
          }}
        >
          <Image source={lesson.thumbnail} style={styles.lessonThumbnail} />
          <View style={styles.lessonInfo}>
            <Text style={styles.lessonTitle}>{lesson.title}</Text>
            <Text style={styles.lessonDuration}>{lesson.duration}</Text>
          </View>
          {lesson.isCompleted && (
            <View style={styles.completedBadge}>
              <Image source={CheckIcon} style={styles.checkIcon} />
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderDownloads = () => (
    <View style={styles.downloadsContainer}>
      {downloads.map((download) => (
        <View key={download.id} style={styles.downloadItem}>
          <View style={styles.downloadInfo}>
            <Text style={styles.downloadTitle}>{download.title}</Text>
            <Text style={styles.downloadSubtitle}>{download.subtitle}</Text>
          </View>
          <TouchableOpacity style={styles.downloadButton}>
            <Image source={download.icon} style={styles.downloadIcon} />
          </TouchableOpacity>
        </View>
      ))}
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

        {/* Tabs */}
        {renderTabs()}

        {/* Content based on active tab */}
        {activeTab === 'lessons' ? renderLessons() : renderDownloads()}
      </ScrollView>

      {/* Enroll Button */}
      <View style={styles.enrollButtonContainer}>
        <TouchableOpacity style={styles.enrollButton}>
          <Text style={styles.enrollButtonText}>Enroll - {courseData.price}</Text>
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
  webView: {
    width: '100%',
    height: '100%',
  },
  videoControls: {
    position: 'absolute',
    bottom: getVerticalSize(10),
    left: getVerticalSize(10),
    right: getVerticalSize(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  videoControlsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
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
  videoControlsRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoControlsTop: {
    position: 'absolute',
    top: getVerticalSize(10),
    right: getVerticalSize(10),
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    padding: getVerticalSize(5),
    marginLeft: getVerticalSize(10),
  },
  controlIcon: {
    fontSize: getFontSize(16),
    color: '#FFFFFF',
  },
  courseInfoContainer: {
    padding: getVerticalSize(20),
    backgroundColor: '#FFFFFF',
  },
  engagementMetrics: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: getVerticalSize(15),
    flexWrap: 'wrap',
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: getVerticalSize(15),
  },
  metricIcon: {
    width: getFontSize(16),
    height: getFontSize(16),
    marginRight: getVerticalSize(5),
    resizeMode: 'contain',
  },
  metricText: {
    fontSize: getFontSize(14),
    color: '#666666',
  },
  bestSellerBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: getVerticalSize(8),
    paddingVertical: getVerticalSize(4),
    borderRadius: getFontSize(12),
    marginRight: getVerticalSize(10),
  },
  bestSellerText: {
    color: '#FFFFFF',
    fontSize: getFontSize(12),
    fontWeight: '600',
  },
  liveBadge: {
    backgroundColor: '#FF4444',
    paddingHorizontal: getVerticalSize(8),
    paddingVertical: getVerticalSize(4),
    borderRadius: getFontSize(12),
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: getFontSize(12),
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
  courseStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: getVerticalSize(15),
  },
  statIcon: {
    width: getFontSize(16),
    height: getFontSize(16),
    marginRight: getVerticalSize(5),
    resizeMode: 'contain',
  },
  statText: {
    fontSize: getFontSize(14),
    color: '#666666',
  },
  separator: {
    width: 1,
    height: getFontSize(16),
    backgroundColor: '#E0E0E0',
    marginRight: getVerticalSize(15),
  },
  lessonsText: {
    fontSize: getFontSize(14),
    color: '#666666',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: getVerticalSize(20),
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tab: {
    flex: 1,
    paddingVertical: getVerticalSize(15),
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#FF6B35',
  },
  tabText: {
    fontSize: getFontSize(16),
    color: '#666666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FF6B35',
    fontWeight: 'bold',
  },
  lessonsContainer: {
    padding: getVerticalSize(20),
  },
  lessonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: getVerticalSize(15),
    padding: getVerticalSize(12),
    backgroundColor: '#F8F8F8',
    borderRadius: getFontSize(8),
  },
  lessonThumbnail: {
    width: getFontSize(60),
    height: getFontSize(40),
    borderRadius: getFontSize(6),
    marginRight: getVerticalSize(12),
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: getFontSize(16),
    fontWeight: '600',
    color: '#000000',
    marginBottom: getVerticalSize(4),
  },
  lessonDuration: {
    fontSize: getFontSize(14),
    color: '#666666',
  },
  completedBadge: {
    width: getFontSize(24),
    height: getFontSize(24),
    borderRadius: getFontSize(12),
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkIcon: {
    width: getFontSize(12),
    height: getFontSize(12),
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  downloadsContainer: {
    padding: getVerticalSize(20),
  },
  downloadItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: getVerticalSize(15),
    padding: getVerticalSize(16),
    backgroundColor: '#E3F2FD',
    borderRadius: getFontSize(8),
  },
  downloadInfo: {
    flex: 1,
  },
  downloadTitle: {
    fontSize: getFontSize(16),
    fontWeight: '600',
    color: '#000000',
    marginBottom: getVerticalSize(4),
  },
  downloadSubtitle: {
    fontSize: getFontSize(14),
    color: '#666666',
  },
  downloadButton: {
    padding: getVerticalSize(8),
  },
  downloadIcon: {
    width: getFontSize(20),
    height: getFontSize(20),
    resizeMode: 'contain',
    tintColor: '#FF6B35',
  },
  enrollButtonContainer: {
    padding: getVerticalSize(20),
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  enrollButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: getVerticalSize(16),
    borderRadius: getFontSize(25),
    alignItems: 'center',
  },
  enrollButtonText: {
    color: '#FFFFFF',
    fontSize: getFontSize(18),
    fontWeight: 'bold',
  },
});

export default CourseDetailScreen;