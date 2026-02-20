import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ImageBackground, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { workoutData } from '../constants/data';

export type PlaylistItem = {
  title: string;
  videoId: string;
};

const DURATIONS = ['30sec', '1min', '2min', '3min', '4min', '5min'];
const FOCUSES = ['All', 'Strength', 'Cardio', 'Mobility', 'Stretching'];
const BODY_PARTS = ['All', 'Upper Body', 'Lower Body', 'Core'];

export default function WorkoutHome() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = true; // Forced Dark Mode as requested

  // Dynamic Theme Colors
  const theme = {
    bg: isDark ? '#000' : '#FFF', // Pure white for a stark, premium light mode
    text: isDark ? '#FFF' : '#000', // Deep black for crisp light mode text
    subtext: isDark ? '#8A8A8E' : '#555555', // Darker gray in light mode for better contrast
    cardBg: isDark ? '#1C1C1E' : '#FFF',
    cardBorder: isDark ? '#2A2A2D' : '#E5E5EA', // Apple-esque border in light mode
    pillBg: isDark ? '#1C1C1E' : '#F2F2F7', // Crisp, light system gray in light mode
    pillText: isDark ? '#FFF' : '#111',
    tint: '#B2FF05', // Volt green for both! It bursts on bright white
    tintText: '#000', // Black text stands out perfectly against the bright Volt green
  };

  const [level, setLevel] = useState('Beginner');
  const [environment, setEnvironment] = useState('Home');
  const [duration, setDuration] = useState('1min');
  const [focus, setFocus] = useState('All');
  const [bodyPart, setBodyPart] = useState('All');

  const [selectedWorkouts, setSelectedWorkouts] = useState<PlaylistItem[]>([]);

  const mode = environment === 'Home' ? 'Home' : 'Office_Detailed';

  let allSections = workoutData[mode]?.[level] || {};
  if (duration === '30sec') {
    allSections = workoutData['Sheet2']?.[level] || {};
  }

  // filter by duration, focus, and body part keywords
  const sections = Object.keys(allSections)
    .filter(key => key.includes(duration))
    .filter(key => focus === 'All' || key.toLowerCase().includes(focus.toLowerCase()))
    .reduce((obj, key) => {
      const filteredExercises = Object.entries(allSections[key]).filter(([exercise]) => {
        if (bodyPart === 'All') return true;

        const name = exercise.toLowerCase();

        // Exhaustive UPPER BODY keywords
        const upperMatches = /upper|push|dip|shoulder|wrist|arm|chest|forearm|neck|thoracic|fly|trap|row|back|pull|bicep|tricep|lat|delt|pec|press|raise|curl|extensions|shrug|circles|opener/i.test(name);

        // Exhaustive LOWER BODY keywords
        const lowerMatches = /lower|squat|lunge|calf|leg|glute|hamstring|quad|ankle|knee|bridge|hip|deadlift|step|kick|abductor|adductor|hinge|toe|heel|soleus|gastrocnemius|thrust/i.test(name);

        // Exhaustive CORE keywords
        const coreMatches = /core|plank|crunch|cat|camel|bend|fold|sit|ab|oblique|twist|hollow|tuck|roll|bird|dog|russian|v-up|mountain|climber|hold|stabil/i.test(name);

        // Return based on selection
        if (bodyPart === 'Upper Body') return upperMatches;
        if (bodyPart === 'Lower Body') return lowerMatches;
        if (bodyPart === 'Core') return coreMatches;

        return true;
      });

      if (filteredExercises.length > 0) {
        obj[key] = Object.fromEntries(filteredExercises);
      }
      return obj;
    }, {} as Record<string, Record<string, string>>);

  const handleToggleSelection = (title: string, videoId: string) => {
    setSelectedWorkouts(prev => {
      const exists = prev.some(w => w.videoId === videoId);
      if (exists) {
        return prev.filter(w => w.videoId !== videoId);
      } else {
        return [...prev, { title, videoId }];
      }
    });
  };

  const handleReadyToStart = () => {
    if (selectedWorkouts.length === 0) {
      Alert.alert('Empty Playlist', 'Please tap the + icon on at least one workout to queue it up!');
      return;
    }

    router.push({
      pathname: '/video',
      params: { playlist: JSON.stringify(selectedWorkouts) }
    });
  };

  const renderPill = (label: string, active: boolean, onPress: () => void) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        styles.pill,
        { backgroundColor: theme.pillBg },
        active && { backgroundColor: theme.tint, borderColor: theme.tint }
      ]}
      onPress={onPress}
    >
      <Text style={[
        styles.pillText,
        { color: theme.pillText },
        active && { color: theme.tintText }
      ]}>{label}</Text>
    </TouchableOpacity>
  );

  const renderSegment = (val1: string, val2: string, current: string, setter: (val: string) => void) => (
    <View style={[styles.segmentContainer, { backgroundColor: isDark ? '#1C1C1E' : '#E5E5EA' }]}>
      <TouchableOpacity
        style={[styles.segmentBtn, current === val1 && { backgroundColor: isDark ? '#2C2C2E' : '#fff' }]}
        onPress={() => setter(val1)}>
        <Text style={[styles.segmentText, { color: isDark ? '#888' : '#888' }, current === val1 && { color: theme.text }]}>{val1}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.segmentBtn, current === val2 && { backgroundColor: isDark ? '#2C2C2E' : '#fff' }]}
        onPress={() => setter(val2)}>
        <Text style={[styles.segmentText, { color: isDark ? '#888' : '#888' }, current === val2 && { color: theme.text }]}>{val2}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 20, backgroundColor: theme.bg }]}>
        <Text style={[styles.headerSubtitle, { color: theme.tint }]}>QUICK WORKOUT</Text>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Live, Love, Laugh.</Text>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Top Toggles */}
        <View style={styles.togglesRow}>
          {renderSegment('Beginner', 'Intermediate', level, setLevel)}
          <View style={{ width: 12 }} />
          {renderSegment('Home', 'Office', environment, setEnvironment)}
        </View>

        {/* Horizontal Filters */}
        <View style={styles.filterSection}>
          <Text style={[styles.sectionHeader, { color: theme.text }]}>Duration</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            {DURATIONS.map(d => (
              <View key={d} style={{ marginRight: 8 }}>
                {renderPill(d, duration === d, () => setDuration(d))}
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.filterSection}>
          <Text style={[styles.sectionHeader, { color: theme.text }]}>Focus</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            {FOCUSES.map(f => (
              <View key={f} style={{ marginRight: 8 }}>
                {renderPill(f, focus === f, () => setFocus(f))}
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.filterSection}>
          <Text style={[styles.sectionHeader, { color: theme.text }]}>Body Part</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            {BODY_PARTS.map(b => (
              <View key={b} style={{ marginRight: 8 }}>
                {renderPill(b, bodyPart === b, () => setBodyPart(b))}
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.divider, { backgroundColor: isDark ? '#2A2A2D' : '#E5E5EA' }]} />

        <View style={styles.resultsHeaderRow}>
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Suggested Routines</Text>
          {selectedWorkouts.length > 0 && (
            <TouchableOpacity style={styles.clearBtn} onPress={() => setSelectedWorkouts([])}>
              <Text style={styles.clearText}>Clear Queue</Text>
            </TouchableOpacity>
          )}
        </View>

        {Object.keys(sections).length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={48} color={theme.subtext} style={{ marginBottom: 16 }} />
            <Text style={[styles.emptyText, { color: theme.text }]}>No routines found for these filters.</Text>
            <Text style={styles.emptySubtext}>Try changing your duration or category.</Text>
          </View>
        ) : null}

        {Object.keys(sections).map((type) => {
          return (
            <View key={type} style={styles.routineGroup}>
              {Object.entries(sections[type]).map(([exercise, videoId]) => {
                const isSelected = selectedWorkouts.some(w => w.videoId === (videoId as string));
                const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

                return (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    key={exercise}
                    style={[
                      styles.workoutCard,
                      { backgroundColor: theme.cardBg, borderColor: theme.cardBorder },
                      isSelected && { borderColor: theme.tint, backgroundColor: isDark ? '#141A0B' : '#FFF0F5' }
                    ]}
                    onPress={() => handleToggleSelection(exercise, videoId as string)}
                  >
                    <ImageBackground
                      source={{ uri: thumbnailUrl }}
                      style={styles.cardImageBg}
                      imageStyle={styles.cardImage}
                    >
                      <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.cardGradient}
                      >
                        <View style={styles.cardContent}>
                          <Text style={styles.cardTitle}>{exercise.replace(/HOME Exercises\s?/gi, '')}</Text>
                          <Text style={styles.cardSubtitle}>{type.replace(/ \d+(min|sec)(_extra)?/gi, '')}</Text>
                        </View>
                        <View style={[
                          styles.queueAddBtn,
                          isSelected && { backgroundColor: theme.tint }
                        ]}>
                          <Ionicons
                            name={isSelected ? "checkmark" : "add"}
                            size={20}
                            color={isSelected ? theme.tintText : "#fff"}
                          />
                        </View>
                      </LinearGradient>
                    </ImageBackground>
                  </TouchableOpacity>
                );
              })}
            </View>
          );
        })}
      </ScrollView>

      {/* Floating Bottom Action Button */}
      {selectedWorkouts.length > 0 && (
        <View style={[styles.bottomFloating, { paddingBottom: insets.bottom || 24 }]}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[styles.floatingStartBtn, { backgroundColor: theme.tint }]}
            onPress={handleReadyToStart}
          >
            <Text style={[styles.floatingStartText, { color: theme.tintText }]}>PLAY ROUTINE • {selectedWorkouts.length}</Text>
            <Ionicons name="arrow-forward" size={20} color={theme.tintText} />
          </TouchableOpacity>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },
  header: {
    paddingHorizontal: 20,
    backgroundColor: '#050505',
    paddingBottom: 24,
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#B2FF05',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: -0.5,
  },
  scrollContent: {
    paddingBottom: 140, // Space for floating button
  },
  body: {
    flex: 1,
  },
  togglesRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  segmentContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  segmentBtnActive: {
    backgroundColor: '#333336',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8A8A8E',
  },
  segmentTextActive: {
    color: '#FFF',
  },
  filterSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  horizontalScroll: {
    paddingHorizontal: 20,
  },
  pill: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#333336',
  },
  pillActive: {
    backgroundColor: '#B2FF05',
    borderColor: '#B2FF05',
  },
  pillText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  pillTextActive: {
    color: '#000',
  },
  divider: {
    height: 1,
    backgroundColor: '#1C1C1E',
    marginVertical: 12,
    marginHorizontal: 20,
  },
  resultsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
    marginTop: 8,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
  },
  clearBtn: {
    backgroundColor: 'rgba(255, 59, 48, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  clearText: {
    fontSize: 12,
    color: '#FF453A',
    fontWeight: '700',
  },
  emptyContainer: {
    padding: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  routineGroup: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  workoutCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden', // to keep the linear gradient inside the border radius
    minHeight: 120, // Dynamic height for image cards, expands for long text!
  },
  workoutCardSelected: {
    borderColor: '#B2FF05',
  },
  cardImageBg: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
  },
  cardImage: {
    resizeMode: 'cover',
  },
  cardGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 16,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingRight: 8,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    lineHeight: 22,
  },
  cardSubtitle: {
    color: '#ccc',
    fontSize: 14,
    fontWeight: '500',
  },
  queueAddBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4, // align with bottom text
  },
  queueAddBtnActive: {
    backgroundColor: '#B2FF05',
  },
  bottomFloating: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 24,
    backgroundColor: 'rgba(5, 5, 5, 0.85)',
  },
  floatingStartBtn: {
    backgroundColor: '#B2FF05',
    flexDirection: 'row',
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#B2FF05',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  floatingStartText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
    marginRight: 8,
  },
});
